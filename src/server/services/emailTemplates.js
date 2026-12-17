/**
 * HTML email templates for Jobzenter – inline styles for email clients.
 * Reach Us: theme-aligned, neat, professional. Study Abroad: travel-themed, impressive.
 */
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://jobzenter.in";
const LOGO_URL = `${SITE_URL}/logo.webp`;

// Theme (Reach Us / main brand)
const YELLOW = "#ffcc00";
const PALE = "#f9f697";
const TEXT = "#2f2f2f";
const TEXT_MUTED = "#4f4f4f";
const BORDER = "#e8e8e8";
const CARD_BG = "#fffef9";

// Study Abroad – travel accent (sky blue)
const TRAVEL_BLUE = "#0c6ea5";
const TRAVEL_LIGHT = "#e8f4fc";

function escapeHtml(str) {
  if (str == null || str === "") return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function isStudyAbroad(record) {
  const s = (record.source || "").toLowerCase();
  return s.includes("study") || s.includes("abroad") || s === "consultation";
}

/** Returns true if message is the auto-generated summary (duplicate of fields). */
function isDuplicateSummaryMessage(message) {
  if (!message || typeof message !== "string") return true;
  const m = message.trim();
  return (
    m.includes("Name:") &&
    m.includes("Email:") &&
    m.includes("Phone:") &&
    (m.includes("Country:") || m.includes("Education Level:") || m.includes("Study Abroad"))
  );
}

/** Two-column row: bold label left, value right (pattern used in Zendesk, HubSpot, Intercom contact emails). */
const ROW_BORDER = `border-bottom: 1px solid ${BORDER};`;
function twoColRow(label, value) {
  if (value == null || value === "") return "";
  const v = escapeHtml(String(value));
  return `
  <tr>
    <td style="padding: 12px 16px 12px 0; font-size: 13px; font-weight: 700; color: ${TEXT}; vertical-align: top; width: 140px; ${ROW_BORDER}">${escapeHtml(label)}</td>
    <td style="padding: 12px 0; font-size: 14px; color: ${TEXT}; line-height: 1.4; ${ROW_BORDER}">${v}</td>
  </tr>`;
}

function twoColRowLink(label, value, href) {
  if (value == null || value === "") return "";
  const v = escapeHtml(String(value));
  const safeHref = href ? String(href).replace(/"/g, "&quot;").replace(/</g, "&lt;") : "#";
  return `
  <tr>
    <td style="padding: 12px 16px 12px 0; font-size: 13px; font-weight: 700; color: ${TEXT}; vertical-align: top; width: 140px; ${ROW_BORDER}">${escapeHtml(label)}</td>
    <td style="padding: 12px 0; font-size: 14px; ${ROW_BORDER}"><a href="${safeHref}" style="color: #0c6ea5; text-decoration: none;">${v}</a></td>
  </tr>`;
}

// —— Reach Us: two-column, bold labels left, answers right ——
function getReachUsAdminHtml(record) {
  const studentName = [record.first_name, record.last_name].filter(Boolean).join(" ") || "—";
  const message = escapeHtml(record.message || "—").replace(/\n/g, "<br/>");

  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>New Contact – Jobzenter</title></head>
<body style="margin:0; padding:0; background:#f0f0f0; font-family: 'Segoe UI', Inter, -apple-system, BlinkMacSystemFont, Roboto, sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f0f0f0; padding: 32px 16px;">
    <tr><td align="center">
      <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px; width:100%; background:#ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 8px 24px rgba(0,0,0,0.06);">
        <tr>
          <td style="background: linear-gradient(135deg, ${PALE} 0%, #fff9c4 100%); padding: 24px 28px; text-align: center; border-bottom: 4px solid ${YELLOW};">
            <a href="${SITE_URL}" target="_blank" rel="noopener"><img src="${LOGO_URL}" alt="Jobzenter" width="140" height="auto" style="display:block; margin:0 auto; max-height: 44px; width: auto;" /></a>
            <p style="margin: 12px 0 0 0; font-size: 13px; color: ${TEXT_MUTED}; font-weight: 500;">Reach Us – New message</p>
          </td>
        </tr>
        <tr>
          <td style="padding: 28px 28px 32px 28px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse: collapse;">
              ${twoColRow("Name", studentName)}
              ${twoColRowLink("Email", record.email, `mailto:${record.email}`)}
              ${twoColRow("Phone", record.phone)}
              ${twoColRow("Subject", record.subject || "—")}
              <tr>
                <td style="padding: 12px 16px 12px 0; font-size: 13px; font-weight: 700; color: ${TEXT}; vertical-align: top; width: 140px; ${ROW_BORDER}">Message</td>
                <td style="padding: 12px 0; font-size: 14px; color: ${TEXT}; line-height: 1.5; ${ROW_BORDER}">${message}</td>
              </tr>
            </table>
            <p style="margin: 20px 0 0 0; font-size: 12px; color: ${TEXT_MUTED}; text-align: center;">Source: Reach Us contact form</p>
          </td>
        </tr>
        <tr>
          <td style="padding: 14px 28px; background: #fafafa; border-top: 1px solid ${BORDER}; font-size: 11px; color: ${TEXT_MUTED}; text-align: center;">
            Jobzenter &middot; <a href="${SITE_URL}" style="color: ${YELLOW}; text-decoration: none; font-weight: 500;">jobzenter.in</a>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

// —— Study Abroad: two-column, no duplicate – show only structured fields ——
function getStudyAbroadAdminHtml(record) {
  const studentName = [record.first_name, record.last_name].filter(Boolean).join(" ") || "—";
  const showMessage = record.message && !isDuplicateSummaryMessage(record.message);
  const messageHtml = showMessage ? escapeHtml(record.message).replace(/\n/g, "<br/>") : "";

  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Study Abroad Enquiry – Jobzenter</title></head>
<body style="margin:0; padding:0; background:#e8f4fc; font-family: 'Segoe UI', Inter, -apple-system, BlinkMacSystemFont, Roboto, sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#e8f4fc; padding: 32px 16px;">
    <tr><td align="center">
      <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px; width:100%; background:#ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 8px 24px rgba(12, 110, 165, 0.12);">
        <tr>
          <td style="background: linear-gradient(135deg, ${TRAVEL_BLUE} 0%, #0a5a8a 100%); padding: 28px 28px; text-align: center;">
            <a href="${SITE_URL}" target="_blank" rel="noopener"><img src="${LOGO_URL}" alt="Jobzenter" width="140" height="auto" style="display:block; margin:0 auto; max-height: 44px; width: auto; filter: brightness(0) invert(1);" /></a>
            <table role="presentation" cellpadding="0" cellspacing="0" style="margin: 20px auto 0; max-width: 320px;">
              <tr>
                <td style="vertical-align: middle; text-align: center;">
                  <p style="margin: 0; font-size: 22px; color: #ffffff; font-weight: 600;">Study Abroad Enquiry</p>
                  <p style="margin: 4px 0 0 0; font-size: 13px; color: rgba(255,255,255,0.9);">New enquiry – global education journey</p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td style="padding: 28px 28px 32px 28px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse: collapse;">
              ${twoColRow("Name", studentName)}
              ${twoColRowLink("Email", record.email, `mailto:${record.email}`)}
              ${twoColRow("Phone", record.phone)}
              ${record.country ? twoColRow("Preferred country", record.country) : ""}
              ${record.education_level ? twoColRow("Education level", record.education_level) : ""}
              ${twoColRow("Subject", record.subject || "Study Abroad Enquiry")}
              ${showMessage ? `<tr>
                <td style="padding: 12px 16px 12px 0; font-size: 13px; font-weight: 700; color: ${TEXT}; vertical-align: top; width: 140px; ${ROW_BORDER}">Additional notes</td>
                <td style="padding: 12px 0; font-size: 14px; color: ${TEXT}; line-height: 1.5; ${ROW_BORDER}">${messageHtml}</td>
              </tr>` : ""}
            </table>
            <p style="margin: 20px 0 0 0; font-size: 12px; color: ${TEXT_MUTED}; text-align: center;">Source: Study Abroad &middot; Follow up within 24 hours</p>
          </td>
        </tr>
        <tr>
          <td style="padding: 14px 28px; background: #f0f8fc; border-top: 1px solid #b8d9ed; font-size: 11px; color: ${TEXT_MUTED}; text-align: center;">
            Jobzenter Study Abroad &middot; <a href="${SITE_URL}/study-abroad" style="color: ${TRAVEL_BLUE}; text-decoration: none; font-weight: 500;">jobzenter.in/study-abroad</a>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

// —— Admin: pick template by source ——
export function getAdminNotificationHtml(record) {
  return isStudyAbroad(record) ? getStudyAbroadAdminHtml(record) : getReachUsAdminHtml(record);
}

// —— Student confirmation: Reach Us (neat, professional) ——
function getReachUsStudentHtml(record) {
  const name = record.first_name || "there";
  const safeName = escapeHtml(name);

  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>We received your message – Jobzenter</title></head>
<body style="margin:0; padding:0; background:#f0f0f0; font-family: 'Segoe UI', Inter, -apple-system, BlinkMacSystemFont, Roboto, sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f0f0f0; padding: 32px 16px;">
    <tr><td align="center">
      <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px; width:100%; background:#ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 8px 24px rgba(0,0,0,0.06);">
        <tr>
          <td style="background: linear-gradient(135deg, ${PALE} 0%, #fff9c4 100%); padding: 24px 28px; text-align: center; border-bottom: 4px solid ${YELLOW};">
            <a href="${SITE_URL}" target="_blank" rel="noopener"><img src="${LOGO_URL}" alt="Jobzenter" width="140" height="auto" style="display:block; margin:0 auto; max-height: 44px; width: auto;" /></a>
          </td>
        </tr>
        <tr>
          <td style="padding: 32px 28px 36px 28px;">
            <p style="margin: 0 0 8px 0; font-size: 20px; color: ${TEXT}; font-weight: 600;">Hi ${safeName},</p>
            <p style="margin: 0 0 20px 0; font-size: 16px; color: ${TEXT}; line-height: 1.6;">Thank you for getting in touch with <strong>Jobzenter</strong>. We have received your message and our team will get back to you shortly.</p>
            <p style="margin: 0; font-size: 15px; color: ${TEXT_MUTED}; line-height: 1.6;">Need us sooner? Email <a href="mailto:admin@jobzenter.in" style="color: ${YELLOW}; text-decoration: underline;">admin@jobzenter.in</a> or call <strong>+91 90577 70577</strong>.</p>
          </td>
        </tr>
        <tr>
          <td style="padding: 14px 28px; background: #fafafa; border-top: 1px solid ${BORDER}; font-size: 11px; color: ${TEXT_MUTED}; text-align: center;">
            Jobzenter &middot; <a href="${SITE_URL}" style="color: ${YELLOW}; text-decoration: none; font-weight: 500;">jobzenter.in</a>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

// —— Student confirmation: Study Abroad (inspiring, travel vibe) ——
function getStudyAbroadStudentHtml(record) {
  const name = record.first_name || "there";
  const safeName = escapeHtml(name);

  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Your study abroad journey – Jobzenter</title></head>
<body style="margin:0; padding:0; background:#e8f4fc; font-family: 'Segoe UI', Inter, -apple-system, BlinkMacSystemFont, Roboto, sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#e8f4fc; padding: 32px 16px;">
    <tr><td align="center">
      <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px; width:100%; background:#ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 8px 24px rgba(12, 110, 165, 0.12);">
        <tr>
          <td style="background: linear-gradient(135deg, ${TRAVEL_BLUE} 0%, #0a5a8a 100%); padding: 28px 28px; text-align: center;">
            <a href="${SITE_URL}" target="_blank" rel="noopener"><img src="${LOGO_URL}" alt="Jobzenter" width="140" height="auto" style="display:block; margin:0 auto; max-height: 44px; width: auto; filter: brightness(0) invert(1);" /></a>
            <table role="presentation" cellpadding="0" cellspacing="0" style="margin: 20px auto 0; max-width: 300px;">
              <tr>
                <td style="vertical-align: middle; text-align: center;">
                  <p style="margin: 0; font-size: 20px; color: #ffffff; font-weight: 600;">Your journey starts here</p>
                  <p style="margin: 4px 0 0 0; font-size: 13px; color: rgba(255,255,255,0.9);">Study Abroad – Jobzenter</p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td style="padding: 32px 28px 36px 28px;">
            <p style="margin: 0 0 8px 0; font-size: 20px; color: ${TEXT}; font-weight: 600;">Hi ${safeName},</p>
            <p style="margin: 0 0 20px 0; font-size: 16px; color: ${TEXT}; line-height: 1.6;">Thank you for your <strong>Study Abroad</strong> enquiry. We’re excited to help you take the next step in your global education.</p>
            <p style="margin: 0 0 20px 0; font-size: 16px; color: ${TEXT}; line-height: 1.6;">Our team will review your details and get back to you within <strong>24 hours</strong> with personalised guidance.</p>
            <p style="margin: 0; font-size: 15px; color: ${TEXT_MUTED}; line-height: 1.6;">Questions? Reply to this email or call <strong>+91 90577 70577</strong>. We’re here to help you soar. ✈️</p>
          </td>
        </tr>
        <tr>
          <td style="padding: 14px 28px; background: #f0f8fc; border-top: 1px solid #b8d9ed; font-size: 11px; color: ${TEXT_MUTED}; text-align: center;">
            Jobzenter Study Abroad &middot; <a href="${SITE_URL}/study-abroad" style="color: ${TRAVEL_BLUE}; text-decoration: none; font-weight: 500;">jobzenter.in/study-abroad</a>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

// —— Student: pick template by source ——
export function getStudentConfirmationHtml(record) {
  return isStudyAbroad(record) ? getStudyAbroadStudentHtml(record) : getReachUsStudentHtml(record);
}

// —— Brochure Request: Student HTML Template ——
export function getBrochureStudentHtml(record) {
  const name = record.first_name || record.name || "Student";
  const safeName = escapeHtml(name);
  const course = record.course || record.subject || "Course";
  const safeCourse = escapeHtml(course);

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${safeCourse} Curriculum – Jobzenter</title>
</head>
<body style="margin:0; padding:0; background:#f4f6f8; font-family: 'Segoe UI', Inter, -apple-system, BlinkMacSystemFont, Roboto, sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f6f8; padding: 32px 16px;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px; width:100%; background:#ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.08);">
        
        <!-- Header with Logo -->
        <tr>
          <td style="background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%); padding: 32px 28px; text-align: center; border-bottom: 4px solid #10b981;">
            <a href="${SITE_URL}" target="_blank" rel="noopener">
              <img src="${LOGO_URL}" alt="Jobzenter" width="150" height="auto" style="display:block; margin:0 auto; max-height: 48px; width: auto;" />
            </a>
            <p style="margin: 14px 0 0 0; font-size: 13px; color: #10b981; font-weight: 600; letter-spacing: 0.5px; text-transform: uppercase;">
              Official Course Curriculum Delivery
            </p>
          </td>
        </tr>

        <!-- Main Body Content -->
        <tr>
          <td style="padding: 36px 32px 24px 32px;">
            <p style="margin: 0 0 12px 0; font-size: 22px; color: #1e293b; font-weight: 700;">
              Hi ${safeName},
            </p>
            <p style="margin: 0 0 20px 0; font-size: 16px; color: #334155; line-height: 1.6;">
              Thank you for your interest in the <strong>${safeCourse}</strong> program at <strong>Jobzenter</strong>!
            </p>

            <!-- Attachment Delivery Box -->
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 12px; margin-bottom: 24px;">
              <tr>
                <td style="padding: 18px 20px;">
                  <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
                    <tr>
                      <td style="font-size: 24px; vertical-align: top; width: 36px; padding-right: 12px;">📄</td>
                      <td style="vertical-align: middle;">
                        <p style="margin: 0; font-size: 15px; color: #166534; font-weight: 700;">
                          Curriculum PDF Attached
                        </p>
                        <p style="margin: 4px 0 0 0; font-size: 14px; color: #15803d; line-height: 1.4;">
                          Your requested <strong>${safeCourse}</strong> syllabus is attached directly to this email for your review.
                        </p>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>

            <p style="margin: 0 0 24px 0; font-size: 15px; color: #475569; line-height: 1.6;">
              At Jobzenter, we don&apos;t just teach theory — we build confident, job-ready IT professionals. Our industry-aligned modules, hands-on practical sessions, and placement assistance help you gain real-world confidence to excel in technical interviews.
            </p>

            <!-- Why Students Choose Jobzenter Section -->
            <div style="background: #fafafa; border: 1px solid #e2e8f0; border-radius: 12px; padding: 24px; margin-bottom: 28px;">
              <p style="margin: 0 0 16px 0; font-size: 16px; color: #0f172a; font-weight: 700;">
                Why Students Choose Jobzenter:
              </p>
              
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size: 14px; color: #334155; line-height: 1.5;">
                <tr>
                  <td style="padding-bottom: 10px; vertical-align: top; width: 24px; color: #10b981; font-weight: 800;">✓</td>
                  <td style="padding-bottom: 10px;"><strong>Industry-Ready Syllabus</strong> – Curriculum continuously updated to match real hiring requirements.</td>
                </tr>
                <tr>
                  <td style="padding-bottom: 10px; vertical-align: top; width: 24px; color: #10b981; font-weight: 800;">✓</td>
                  <td style="padding-bottom: 10px;"><strong>Live &amp; Practical Learning</strong> – Hands-on lab sessions and guided coding exercises.</td>
                </tr>
                <tr>
                  <td style="padding-bottom: 10px; vertical-align: top; width: 24px; color: #10b981; font-weight: 800;">✓</td>
                  <td style="padding-bottom: 10px;"><strong>Mentor Guidance</strong> – One-on-one mentorship from experienced IT professionals.</td>
                </tr>
                <tr>
                  <td style="padding-bottom: 10px; vertical-align: top; width: 24px; color: #10b981; font-weight: 800;">✓</td>
                  <td style="padding-bottom: 10px;"><strong>Placement Support</strong> – ATS resume building, mock interviews, and active company drives.</td>
                </tr>
                <tr>
                  <td style="padding-bottom: 0; vertical-align: top; width: 24px; color: #10b981; font-weight: 800;">✓</td>
                  <td style="padding-bottom: 0;"><strong>Real-Time Projects</strong> – Work on production-style capstone projects to showcase in your portfolio.</td>
                </tr>
              </table>
            </div>

            <!-- Call To Action Button -->
            <div style="text-align: center; margin: 32px 0 16px 0;">
              <a href="${SITE_URL}/reach-us" target="_blank" rel="noopener" style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: #ffffff; text-decoration: none; padding: 14px 32px; font-size: 15px; font-weight: 700; border-radius: 50px; display: inline-block; box-shadow: 0 4px 14px rgba(16, 185, 129, 0.35);">
                Talk to Our Career Counsellor &rarr;
              </a>
            </div>
          </td>
        </tr>

        <!-- Contact & Support Footer -->
        <tr>
          <td style="padding: 24px 32px; background: #f8fafc; border-top: 1px solid #e2e8f0; font-size: 13px; color: #64748b; line-height: 1.6; text-align: center;">
            <p style="margin: 0 0 8px 0; font-weight: 600; color: #334155;">
              Have questions? We&apos;re here to help!
            </p>
            <p style="margin: 0 0 16px 0;">
              📞 Call us: <a href="tel:+919057770577" style="color: #059669; text-decoration: none; font-weight: 600;">+91 90577 70577</a> &nbsp;|&nbsp; 
              ✉️ Email: <a href="mailto:admin@jobzenter.in" style="color: #059669; text-decoration: none; font-weight: 600;">admin@jobzenter.in</a>
            </p>
            <p style="margin: 0; font-size: 11px; color: #94a3b8;">
              Jobzenter &middot; Software Training &amp; Placements &middot; <a href="${SITE_URL}" style="color: #64748b; text-decoration: none;">jobzenter.in</a><br/>
              &copy; ${new Date().getFullYear()} Jobzenter. All rights reserved.
            </p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

// —— Brochure Request: Admin HTML Notification Template ——
export function getBrochureAdminHtml(record) {
  const studentName = record.first_name || record.name || "—";
  const course = record.course || record.subject || "—";
  const message = escapeHtml(record.message || "—").replace(/\n/g, "<br/>");

  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>New Brochure Request – Jobzenter</title></head>
<body style="margin:0; padding:0; background:#f0f0f0; font-family: 'Segoe UI', Inter, -apple-system, BlinkMacSystemFont, Roboto, sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f0f0f0; padding: 32px 16px;">
    <tr><td align="center">
      <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px; width:100%; background:#ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 8px 24px rgba(0,0,0,0.06);">
        <tr>
          <td style="background: linear-gradient(135deg, ${PALE} 0%, #fff9c4 100%); padding: 24px 28px; text-align: center; border-bottom: 4px solid ${YELLOW};">
            <a href="${SITE_URL}" target="_blank" rel="noopener"><img src="${LOGO_URL}" alt="Jobzenter" width="140" height="auto" style="display:block; margin:0 auto; max-height: 44px; width: auto;" /></a>
            <p style="margin: 12px 0 0 0; font-size: 13px; color: ${TEXT_MUTED}; font-weight: 600;">Get Brochure Request – ${escapeHtml(course)}</p>
          </td>
        </tr>
        <tr>
          <td style="padding: 28px 28px 32px 28px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse: collapse;">
              ${twoColRow("Student Name", studentName)}
              ${twoColRowLink("Email", record.email, `mailto:${record.email}`)}
              ${twoColRow("Phone", record.phone)}
              ${twoColRow("Course Requested", course)}
              ${record.mode ? twoColRow("Mode", record.mode) : ""}
              ${record.pincode ? twoColRow("Pincode", record.pincode) : ""}
              <tr>
                <td style="padding: 12px 16px 12px 0; font-size: 13px; font-weight: 700; color: ${TEXT}; vertical-align: top; width: 140px; ${ROW_BORDER}">Message</td>
                <td style="padding: 12px 0; font-size: 14px; color: ${TEXT}; line-height: 1.5; ${ROW_BORDER}">${message}</td>
              </tr>
            </table>
            <p style="margin: 20px 0 0 0; font-size: 12px; color: ${TEXT_MUTED}; text-align: center;">Source: Get Brochure modal form &middot; Automated curriculum PDF sent to student</p>
          </td>
        </tr>
        <tr>
          <td style="padding: 14px 28px; background: #fafafa; border-top: 1px solid ${BORDER}; font-size: 11px; color: ${TEXT_MUTED}; text-align: center;">
            Jobzenter &middot; <a href="${SITE_URL}" style="color: ${YELLOW}; text-decoration: none; font-weight: 500;">jobzenter.in</a>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}


// —— Generic website lead: Admin HTML Notification Template ——
export function getLeadAdminHtml(lead) {
  const studentName = lead.student_name || lead.studentName || lead.name || "—";
  const course = lead.course || "General Enquiry";
  const message = escapeHtml(lead.message || "—").replace(/\n/g, "<br/>");

  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>New Lead – Jobzenter</title></head>
<body style="margin:0; padding:0; background:#f0f0f0; font-family: 'Segoe UI', Inter, -apple-system, BlinkMacSystemFont, Roboto, sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f0f0f0; padding: 32px 16px;">
    <tr><td align="center">
      <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px; width:100%; background:#ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 8px 24px rgba(0,0,0,0.06);">
        <tr>
          <td style="background: linear-gradient(135deg, ${PALE} 0%, #fff9c4 100%); padding: 24px 28px; text-align: center; border-bottom: 4px solid ${YELLOW};">
            <a href="${SITE_URL}" target="_blank" rel="noopener"><img src="${LOGO_URL}" alt="Jobzenter" width="140" height="auto" style="display:block; margin:0 auto; max-height: 44px; width: auto;" /></a>
            <p style="margin: 12px 0 0 0; font-size: 13px; color: ${TEXT_MUTED}; font-weight: 600;">New Lead – ${escapeHtml(course)}</p>
          </td>
        </tr>
        <tr>
          <td style="padding: 28px 28px 32px 28px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse: collapse;">
              ${twoColRow("Student Name", studentName)}
              ${twoColRowLink("Email", lead.email, lead.email ? `mailto:${lead.email}` : "")}
              ${twoColRow("Phone", lead.phone)}
              ${twoColRow("Course", course)}
              ${lead.mode ? twoColRow("Mode", lead.mode) : ""}
              ${lead.pincode ? twoColRow("Pincode", lead.pincode) : ""}
              ${lead.form_name ? twoColRow("Form", lead.form_name) : ""}
              ${lead.zen_lead_id ? twoColRow("Zen Lead ID", lead.zen_lead_id) : ""}
              <tr>
                <td style="padding: 12px 16px 12px 0; font-size: 13px; font-weight: 700; color: ${TEXT}; vertical-align: top; width: 140px; ${ROW_BORDER}">Message</td>
                <td style="padding: 12px 0; font-size: 14px; color: ${TEXT}; line-height: 1.5; ${ROW_BORDER}">${message}</td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td style="padding: 14px 28px; background: #fafafa; border-top: 1px solid ${BORDER}; font-size: 11px; color: ${TEXT_MUTED}; text-align: center;">
            Jobzenter &middot; <a href="${SITE_URL}" style="color: ${YELLOW}; text-decoration: none; font-weight: 500;">jobzenter.in</a>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}


// —— Generic lead acknowledgement (sent to the person who submitted any website form) ——
export function getLeadAcknowledgementHtml(lead) {
  const name = lead.student_name || lead.studentName || lead.name || "there";
  const safeName = escapeHtml(String(name).trim().split(/\s+/)[0] || "there");
  const fullName = escapeHtml(String(name).trim());
  const rawCourse = String(lead.course || "").trim();
  const hasCourse = rawCourse && rawCourse.toLowerCase() !== "general enquiry";
  const safeCourse = escapeHtml(rawCourse);
  const safePhone = escapeHtml(lead.phone || "");

  const summaryRows = [
    twoColRow("Name", fullName),
    hasCourse ? twoColRow("Enquiry for", rawCourse) : "",
    safePhone ? twoColRow("Contact number", lead.phone) : "",
  ].join("");

  const intro = hasCourse
    ? `Thank you for your interest in <strong>${safeCourse}</strong> at <strong>Jobzenter</strong>. We have received your enquiry and our team is already on it.`
    : `Thank you for reaching out to <strong>Jobzenter</strong>. We have received your enquiry and our team is already on it.`;

  const step = (n, title, text) => `
    <tr>
      <td style="vertical-align: top; width: 36px; padding: 0 0 14px 0;">
        <div style="width: 26px; height: 26px; line-height: 26px; border-radius: 50%; background: ${YELLOW}; color: ${TEXT}; font-size: 13px; font-weight: 700; text-align: center;">${n}</div>
      </td>
      <td style="vertical-align: top; padding: 2px 0 14px 0; font-size: 14px; color: ${TEXT}; line-height: 1.5;">
        <strong>${title}</strong><br/><span style="color: ${TEXT_MUTED};">${text}</span>
      </td>
    </tr>`;

  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Thank you for your enquiry – Jobzenter</title></head>
<body style="margin:0; padding:0; background:#f0f0f0; font-family: 'Segoe UI', Inter, -apple-system, BlinkMacSystemFont, Roboto, sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f0f0f0; padding: 32px 16px;">
    <tr><td align="center">
      <table role="presentation" width="580" cellpadding="0" cellspacing="0" style="max-width:580px; width:100%; background:#ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 8px 24px rgba(0,0,0,0.06);">
        <tr>
          <td style="background: linear-gradient(135deg, ${PALE} 0%, #fff9c4 100%); padding: 24px 28px; text-align: center; border-bottom: 4px solid ${YELLOW};">
            <a href="${SITE_URL}" target="_blank" rel="noopener"><img src="${LOGO_URL}" alt="Jobzenter" width="140" height="auto" style="display:block; margin:0 auto; max-height: 44px; width: auto;" /></a>
            <p style="margin: 12px 0 0 0; font-size: 13px; color: ${TEXT_MUTED}; font-weight: 600; letter-spacing: 0.3px;">Enquiry Received</p>
          </td>
        </tr>
        <tr>
          <td style="padding: 32px 28px 8px 28px;">
            <p style="margin: 0 0 12px 0; font-size: 20px; color: ${TEXT}; font-weight: 600;">Hi ${safeName},</p>
            <p style="margin: 0 0 22px 0; font-size: 15px; color: ${TEXT}; line-height: 1.6;">${intro}</p>

            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse: collapse; background: ${CARD_BG}; border: 1px solid ${BORDER}; border-radius: 10px; margin-bottom: 26px;">
              <tr><td style="padding: 6px 18px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse: collapse;">
                  ${summaryRows}
                </table>
              </td></tr>
            </table>

            <p style="margin: 0 0 14px 0; font-size: 15px; color: ${TEXT}; font-weight: 700;">What happens next</p>
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
              ${step(1, "Review", "Our counselling team reviews the details you shared.")}
              ${step(2, "We get in touch", "A counsellor will call or email you within 24 hours.")}
              ${step(3, "Personalised guidance", "You will get clear answers on curriculum, batch timings, fees and placement support.")}
            </table>
          </td>
        </tr>
        <tr>
          <td style="padding: 8px 28px 30px 28px; text-align: center;">
            <a href="${SITE_URL}/courses" target="_blank" rel="noopener" style="display: inline-block; background: ${YELLOW}; color: ${TEXT}; text-decoration: none; padding: 12px 28px; font-size: 14px; font-weight: 700; border-radius: 8px;">Explore Our Courses</a>
          </td>
        </tr>
        <tr>
          <td style="padding: 20px 28px; background: #fafafa; border-top: 1px solid ${BORDER}; font-size: 13px; color: ${TEXT_MUTED}; line-height: 1.6; text-align: center;">
            Need help sooner? Call <a href="tel:+919057770577" style="color: ${TEXT}; font-weight: 600; text-decoration: none;">+91 90577 70577</a>
            or write to <a href="mailto:admin@jobzenter.in" style="color: ${TEXT}; font-weight: 600; text-decoration: none;">admin@jobzenter.in</a>.
            <p style="margin: 14px 0 0 0; font-size: 11px; color: #8a8a8a;">
              You are receiving this email because you submitted an enquiry on jobzenter.in. If this wasn&apos;t you, you can safely ignore this message.<br/>
              &copy; ${new Date().getFullYear()} Jobzenter &middot; <a href="${SITE_URL}" style="color: #8a8a8a; text-decoration: underline;">jobzenter.in</a>
            </p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}
