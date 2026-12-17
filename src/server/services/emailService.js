import path from "path";
import fs from "fs";
import nodemailer from "nodemailer";
import {
  getAdminNotificationHtml,
  getStudentConfirmationHtml,
  getBrochureStudentHtml,
  getBrochureAdminHtml,
  getLeadAcknowledgementHtml,
  getLeadAdminHtml,
} from "./emailTemplates.js";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || process.env.SMTP_USER || "admin@jobzenter.in";
const FROM_EMAIL = process.env.FROM_EMAIL || process.env.SMTP_USER;
const FROM_NAME = process.env.FROM_NAME || "Jobzenter";

let transporter = null;

function getTransporter() {
  if (transporter) return transporter;
  const host = process.env.SMTP_HOST;
  const port = parseInt(process.env.SMTP_PORT || "587", 10);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD || process.env.SMTP_PASS;
  if (!host || !user || !pass) {
    throw new Error(
      "Email not configured. Set SMTP_HOST, SMTP_USER, and SMTP_PASSWORD in .env.local"
    );
  }
  transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
  return transporter;
}

function getAdminNotificationText(record) {
  const studentName = [record.first_name, record.last_name].filter(Boolean).join(" ");
  const lines = [
    `Student Name: ${studentName}`,
    `Email: ${record.email}`,
    `Phone Number: ${record.phone}`,
    `Subject: ${record.subject || "-"}`,
    "",
    "Message:",
    record.message || "-",
  ];
  if (record.country) lines.push("", `Country: ${record.country}`);
  if (record.education_level) lines.push(`Education Level: ${record.education_level}`);
  if (record.source) lines.push("", `Source: ${record.source}`);
  return lines.join("\n");
}

/**
 * Map course title/slug → curriculum PDF in public/curriculum.
 * Related courses in the same track may share a category PDF when a dedicated file exists.
 */
export function resolveCurriculumPdf(courseName = "") {
  const norm = (courseName || "").toLowerCase().trim();
  if (!norm) return [];

  /** @type {{ filename: string, displayFilename: string } | null} */
  let match = null;

  // Order: most specific first
  if (norm.includes(".net") || norm.includes("dotnet")) {
    match = { filename: ".net fullstack.pdf", displayFilename: ".NET_Fullstack_Curriculum.pdf" };
  } else if (norm.includes("mern")) {
    match = { filename: "mern-stack.pdf", displayFilename: "MERN_Stack_Curriculum.pdf" };
  } else if (norm.includes("mean")) {
    match = { filename: "mean-stack.pdf", displayFilename: "MEAN_Stack_Curriculum.pdf" };
  } else if (
    norm.includes("java") &&
    (norm.includes("full") ||
      norm.includes("stack") ||
      norm.includes("core java") ||
      norm.includes("advanced java"))
  ) {
    match = { filename: "java fullstack.pdf", displayFilename: "Java_Fullstack_Curriculum.pdf" };
  } else if (norm.includes("react native") || norm === "react-fullstack") {
    match = { filename: "react native.pdf", displayFilename: "React_Native_Curriculum.pdf" };
  } else if (
    norm.includes("selenium") ||
    norm.includes("playwright") ||
    norm.includes("typescript") ||
    norm.includes("software testing") ||
    norm.includes("test automation") ||
    norm === "java" ||
    norm === "java-for-test-automation"
  ) {
    match = { filename: "software-testing.pdf", displayFilename: "Software_Testing_Curriculum.pdf" };
  } else if (norm.includes("aws")) {
    match = { filename: "aws devops.pdf", displayFilename: "AWS_DevOps_Curriculum.pdf" };
  } else if (
    (norm.includes("cloud") && norm.includes("devops")) ||
    norm === "devops" ||
    norm.includes("kubernetes") ||
    norm.includes("jenkins") ||
    norm.includes("terraform")
  ) {
    // cloud devops.pdf — DevOps track courses
    match = { filename: "cloud devops.pdf", displayFilename: "Cloud_DevOps_Curriculum.pdf" };
  } else if (norm.includes("data engineering") && !norm.includes("gcp")) {
    match = {
      filename: "data engineering azure.pdf",
      displayFilename: "Data_Engineering_Azure_Curriculum.pdf",
    };
  } else if (norm.includes("azure") && !norm.includes("data")) {
    match = { filename: "azure.pdf", displayFilename: "Azure_Curriculum.pdf" };
  } else if (
    (norm.includes("google cloud") || norm.includes("gcp")) &&
    !norm.includes("data engineering")
  ) {
    match = { filename: "google cloud.pdf", displayFilename: "Google_Cloud_Curriculum.pdf" };
  } else if (norm.includes("python")) {
    match = { filename: "core python.pdf", displayFilename: "Python_Curriculum.pdf" };
  } else if (
    norm === "sql" ||
    norm.includes("sql ") ||
    norm.endsWith(" sql") ||
    norm.includes("-sql") ||
    norm.includes("mssql") ||
    norm.includes("mysql") ||
    norm.includes("postgresql")
  ) {
    match = { filename: "sql.pdf", displayFilename: "SQL_Curriculum.pdf" };
  } else if (norm.includes("power automate") || norm.includes("powerautomation")) {
    match = { filename: "power automate.pdf", displayFilename: "Power_Automate_Curriculum.pdf" };
  } else if (norm.includes("power bi") || norm.includes("powerbi")) {
    match = { filename: "power bi.pdf", displayFilename: "Power_BI_Curriculum.pdf" };
  } else if (
    norm.includes("ethical hacking") ||
    norm.includes("cyber security") ||
    norm.includes("cybersecurity") ||
    norm.includes("hacking")
  ) {
    match = { filename: "ethical hacking.pdf", displayFilename: "Ethical_Hacking_Curriculum.pdf" };
  } else if (
    norm.includes("digital marketing") ||
    norm === "dm" ||
    norm.includes("seo") ||
    norm.includes("social media") ||
    norm.includes("linkedin marketing") ||
    norm.includes("meta campaign")
  ) {
    // digital marketing.pdf — Digital Marketing category courses
    match = { filename: "digital marketing.pdf", displayFilename: "Digital_Marketing_Curriculum.pdf" };
  } else if (norm.includes("salesforce")) {
    match = { filename: "salesforce.pdf", displayFilename: "Salesforce_Curriculum.pdf" };
  } else if (
    norm.includes("ui/ux") ||
    norm.includes("ui ux") ||
    norm.includes("uiux") ||
    (norm.includes("ui") && norm.includes("ux")) ||
    norm.includes("figma") ||
    norm.includes("photoshop") ||
    norm.includes("graphic design") ||
    norm.includes("canva")
  ) {
    // ui ux.pdf — UI/UX Designing category courses
    match = { filename: "ui ux.pdf", displayFilename: "UI_UX_Curriculum.pdf" };
  } else if (norm.includes("spoken english") || norm.includes("spoken")) {
    match = { filename: "spoken english.pdf", displayFilename: "Spoken_English_Curriculum.pdf" };
  } else if (
    norm.includes("c programming") ||
    norm === "c-programming" ||
    norm.includes("c and c++") ||
    norm.includes("c/c++") ||
    norm.includes("c++")
  ) {
    // c programming.pdf — C / C++ track
    match = { filename: "c programming.pdf", displayFilename: "C_Programming_Curriculum.pdf" };
  }

  if (!match) return [];

  const filePath = path.join(process.cwd(), "public", "curriculum", match.filename);
  if (fs.existsSync(filePath)) {
    return [{ filename: match.displayFilename, path: filePath }];
  }
  return [];
}


/**
 * Send contact form notification to admin (HTML template with logo and brand colours).
 */
export async function sendAdminNotification(record) {
  const studentName = [record.first_name, record.last_name].filter(Boolean).join(" ");
  await getTransporter().sendMail({
    from: FROM_EMAIL ? `"${FROM_NAME}" <${FROM_EMAIL}>` : FROM_NAME,
    to: ADMIN_EMAIL,
    subject: `[Jobzenter Contact] ${record.subject || "New enquiry"} – ${studentName}`,
    text: getAdminNotificationText(record),
    html: getAdminNotificationHtml(record),
  });
}

/**
 * Send confirmation email to the student (HTML template with logo and brand colours).
 */
export async function sendStudentConfirmation(record) {
  const text =
    "Thank you for contacting Jobzenter. Our team will get back to you shortly.";
  await getTransporter().sendMail({
    from: FROM_EMAIL ? `"${FROM_NAME}" <${FROM_EMAIL}>` : FROM_NAME,
    to: record.email,
    subject: "We received your message – Jobzenter",
    text,
    html: getStudentConfirmationHtml(record),
  });
}

/**
 * Send an instant "we received your enquiry" email to anyone who submits a website lead form.
 * @param {{ student_name: string, email: string, phone?: string, course?: string }} lead
 */
export async function sendLeadAcknowledgement(lead) {
  const name = String(lead.student_name || "").trim();
  const firstName = name.split(/\s+/)[0] || "there";
  const course = String(lead.course || "").trim();
  const hasCourse = course && course.toLowerCase() !== "general enquiry";

  const text = [
    `Hi ${firstName},`,
    "",
    hasCourse
      ? `Thank you for your interest in ${course} at Jobzenter. We have received your enquiry.`
      : "Thank you for reaching out to Jobzenter. We have received your enquiry.",
    "",
    "What happens next:",
    "1. Our counselling team reviews your details.",
    "2. A counsellor will call or email you within 24 hours.",
    "3. You will get clear guidance on curriculum, batch timings, fees and placement support.",
    "",
    "Need help sooner? Call +91 90577 70577 or write to admin@jobzenter.in.",
    "",
    "Best regards,",
    "Team Jobzenter",
    "https://jobzenter.in",
  ].join("\n");

  await getTransporter().sendMail({
    from: FROM_EMAIL ? `"${FROM_NAME}" <${FROM_EMAIL}>` : FROM_NAME,
    to: lead.email,
    replyTo: ADMIN_EMAIL,
    subject: hasCourse
      ? `Thank you for your interest in ${course} – Jobzenter`
      : "Thank you for contacting Jobzenter",
    text,
    html: getLeadAcknowledgementHtml(lead),
  });
}

/**
 * Notify Jobzenter/admin that a new website enquiry arrived.
 * @param {{ student_name?: string, email?: string, phone?: string, course?: string, form_name?: string, zen_lead_id?: string }} lead
 */
export async function sendLeadAdminNotification(lead) {
  const studentName = String(lead.student_name || lead.studentName || lead.name || "Student").trim();
  const course = String(lead.course || "General Enquiry").trim();
  const adminRecipients = Array.from(
    new Set(["admin@jobzenter.in", "jobzenter24@gmail.com", ADMIN_EMAIL].filter(Boolean))
  );

  await getTransporter().sendMail({
    from: FROM_EMAIL ? `"${FROM_NAME}" <${FROM_EMAIL}>` : FROM_NAME,
    to: adminRecipients,
    replyTo: lead.email || ADMIN_EMAIL,
    subject: `[Jobzenter New Lead] ${course} – ${studentName}`,
    text: [
      "New website lead:",
      `Name: ${studentName}`,
      `Email: ${lead.email || "-"}`,
      `Phone: ${lead.phone || "-"}`,
      `Course: ${course}`,
      `Form: ${lead.form_name || "-"}`,
      `Zen Lead ID: ${lead.zen_lead_id || "-"}`,
      "",
      "Message:",
      lead.message || "-",
    ].join("\n"),
    html: getLeadAdminHtml(lead),
  });
}

/**
 * Send brochure curriculum PDF to student + notify admin.
 */
export async function sendBrochureEmails(record) {
  const studentName = record.first_name || record.name || "Student";
  const course = record.course || record.subject || "Course";
  const attachments = resolveCurriculumPdf(course);
  const fromAddress = FROM_EMAIL ? `"${FROM_NAME}" <${FROM_EMAIL}>` : FROM_NAME;

  // 1. Send Student Email with PDF Attachment
  const studentPromise = getTransporter().sendMail({
    from: fromAddress,
    to: record.email,
    subject: `Your ${course} Course Curriculum – Jobzenter`,
    text: `Hi ${studentName},\n\nThank you for requesting the brochure for ${course}. Please find the curriculum PDF attached.\n\nBest regards,\nJobzenter Team`,
    html: getBrochureStudentHtml(record),
    attachments,
  });

  // 2. Send Admin Notification Email to BOTH admin@jobzenter.in and jobzenter24@gmail.com
  const adminRecipients = Array.from(
    new Set(["admin@jobzenter.in", "jobzenter24@gmail.com", ADMIN_EMAIL].filter(Boolean))
  );
  const adminPromise = getTransporter().sendMail({
    from: fromAddress,
    to: adminRecipients,
    subject: `[Brochure Request] ${course} – ${studentName}`,
    text: `New Brochure Request:\nName: ${studentName}\nEmail: ${record.email}\nPhone: ${record.phone}\nCourse: ${course}\nMode: ${record.mode || "-"}\nPincode: ${record.pincode || "-"}\nMessage: ${record.message || "-"}`,
    html: getBrochureAdminHtml(record),
  });

  const results = await Promise.allSettled([studentPromise, adminPromise]);
  const studentResult = results[0];
  const adminResult = results[1];

  if (studentResult.status === "rejected") {
    console.error("[sendBrochureEmails] Student email failed:", studentResult.reason?.message || studentResult.reason);
    throw new Error(
      studentResult.reason?.message ||
        "Failed to send curriculum PDF to the student email."
    );
  }
  if (adminResult.status === "rejected") {
    console.error("[sendBrochureEmails] Admin email failed:", adminResult.reason?.message || adminResult.reason);
    // Student mail already sent — don't fail the whole request for admin notify only
  }
}

export function isEmailConfigured() {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      (process.env.SMTP_PASSWORD || process.env.SMTP_PASS)
  );
}

