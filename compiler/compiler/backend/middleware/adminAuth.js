const crypto = require('crypto');

function getTokenSecret() {
    return String(process.env.COMPILER_ADMIN_TOKEN_SECRET || '').trim();
}

function timingSafeEqualString(a, b) {
    const left = Buffer.from(String(a));
    const right = Buffer.from(String(b));
    if (left.length !== right.length) {
        crypto.timingSafeEqual(left, left);
        return false;
    }
    return crypto.timingSafeEqual(left, right);
}

function extractBearerToken(req) {
    const header = req.headers.authorization || '';
    const match = String(header).match(/^Bearer\s+(.+)$/i);
    return match ? match[1].trim() : '';
}

function verifyAdminToken(token) {
    const secret = getTokenSecret();
    if (!secret) {
        return { ok: false, status: 503, error: 'Admin authentication is not configured on the server.' };
    }

    if (!token || typeof token !== 'string' || !token.includes('.')) {
        return { ok: false, status: 401, error: 'Unauthorized' };
    }

    const [payloadPart, signature] = token.split('.');
    if (!payloadPart || !signature) {
        return { ok: false, status: 401, error: 'Unauthorized' };
    }

    const expected = crypto
        .createHmac('sha256', secret)
        .update(payloadPart)
        .digest('base64url');

    if (!timingSafeEqualString(signature, expected)) {
        return { ok: false, status: 401, error: 'Unauthorized' };
    }

    let payload;
    try {
        payload = JSON.parse(Buffer.from(payloadPart, 'base64url').toString('utf8'));
    } catch {
        return { ok: false, status: 401, error: 'Unauthorized' };
    }

    const allowedRoles = new Set(['compiler-admin', 'lead-admin', 'super-admin']);
    if (!payload?.sub || !allowedRoles.has(payload.role)) {
        return { ok: false, status: 401, error: 'Unauthorized' };
    }

    if (!payload.exp || Date.now() > Number(payload.exp)) {
        return { ok: false, status: 401, error: 'Session expired' };
    }

    return { ok: true, adminId: String(payload.sub) };
}

/**
 * Require a valid compiler-admin Bearer token (or ADMIN_API_SECRET via x-admin-key).
 */
function requireAdminAuth(req, res, next) {
    const bearer = extractBearerToken(req);
    if (bearer) {
        const result = verifyAdminToken(bearer);
        if (!result.ok) {
            return res.status(result.status).json({ success: false, message: result.error });
        }
        req.admin = { id: result.adminId };
        return next();
    }

    const adminKey = req.headers['x-admin-key'];
    const expectedKey = String(process.env.ADMIN_API_SECRET || '').trim();
    if (expectedKey && adminKey && timingSafeEqualString(adminKey, expectedKey)) {
        req.admin = { id: 'api-key' };
        return next();
    }

    return res.status(401).json({ success: false, message: 'Unauthorized' });
}

module.exports = {
    requireAdminAuth,
    verifyAdminToken,
    extractBearerToken,
};
