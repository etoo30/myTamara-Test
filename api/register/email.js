import { readRegistration } from "../../lib/registration.js";
import { sendRegistrationEmail } from "../../lib/email.js";

export default async function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ error: "Method tidak diizinkan." });
  }

  if (request.body?.company) {
    return response.status(200).json({ message: "Pendaftaran berhasil dikirim." });
  }

  const { errors, registration } = readRegistration(request.body);
  if (Object.keys(errors).length) {
    return response.status(400).json({ error: "Periksa kembali data pendaftaran.", fields: errors });
  }

  try {
    await sendRegistrationEmail(registration);
    return response.status(200).json({ message: "Pendaftaran berhasil dikirim ke email tim Sahabat Tamara." });
  } catch (error) {
    console.error("SMTP registration delivery failed:", error);
    return response.status(502).json({ error: "Email belum berhasil dikirim. Periksa konfigurasi SMTP lalu coba lagi." });
  }
}
