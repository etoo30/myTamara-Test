import nodemailer from "nodemailer";

export async function sendRegistrationEmail(registration) {
  const required = ["SMTP_HOST", "SMTP_USER", "SMTP_PASS", "SMTP_FROM", "ADMIN_EMAIL"];
  const missing = required.filter((name) => !process.env[name]);
  if (missing.length) throw new Error(`Environment email belum lengkap: ${missing.join(", ")}`);

  const port = Number(process.env.SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: process.env.SMTP_SECURE
      ? process.env.SMTP_SECURE.toLowerCase() === "true"
      : port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });

  const lines = [
    "Ada pendaftaran Sahabat Tamara baru.",
    "",
    `Nama: ${registration.fullName}`,
    `WhatsApp: ${registration.whatsapp}`,
    `Email pendaftar: ${registration.email || "Tidak diisi"}`,
    `Kota: ${registration.city}`,
    `Alasan bergabung: ${registration.reason || "Tidak diisi"}`,
  ];

  return transporter.sendMail({
    from: process.env.SMTP_FROM,
    to: process.env.ADMIN_EMAIL,
    replyTo: registration.email || undefined,
    subject: `Pendaftaran Sahabat Tamara — ${registration.fullName}`,
    text: lines.join("\n"),
  });
}
