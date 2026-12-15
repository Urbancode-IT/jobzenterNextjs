const express = require('express');
const crypto = require('crypto');
const router = express.Router();

const TOKEN_TTL_MS = 8 * 60 * 60 * 1000;

function timingSafeEqualString(a, b) {
    const left = Buffer.from(String(a));
    const right = Buffer.from(String(b));
    if (left.length !== right.length) {
        crypto.timingSafeEqual(left, left);
        return false;
    }
    return crypto.timingSafeEqual(left, right);
}

function createAdminToken(adminId, secret) {
    const payload = {
        sub: adminId,
        role: 'compiler-admin',
        exp: Date.now() + TOKEN_TTL_MS,
    };
    const payloadPart = Buffer.from(JSON.stringify(payload)).toString('base64url');
    const signature = crypto.createHmac('sha256', secret).update(payloadPart).digest('base64url');
    return `${payloadPart}.${signature}`;
}

/**
 * POST /api/admin/login
 * Alternate login endpoint on the compiler API (same env credentials/token format).
 */
router.post('/login', (req, res) => {
    const expectedId = String(process.env.COMPILER_ADMIN_ID || '').trim();
    const expectedPassword = String(process.env.COMPILER_ADMIN_PASSWORD || '');
    const secret = String(process.env.COMPILER_ADMIN_TOKEN_SECRET || '').trim();

    if (!expectedId || !expectedPassword || !secret) {
        return res.status(503).json({
            success: false,
            message: 'Admin authentication is not configured on the server.',
        });
    }

    const id = String(req.body?.id || '').trim();
    const password = String(req.body?.password || '');
    const idOk = timingSafeEqualString(id, expectedId);
    const passOk = timingSafeEqualString(password, expectedPassword);

    if (!idOk || !passOk) {
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const token = createAdminToken(expectedId, secret);
    return res.json({ success: true, token, expiresInHours: 8 });
});

module.exports = router;
