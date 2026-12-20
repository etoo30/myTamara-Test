import { readRegistration } from "../../lib/registration.js";
import { sendRegistrationWhatsApp } from "../../lib/whatsapp.js";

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
    await sendRegistrationWhatsApp(registration);
    return response.status(200).json({ message: "Konfirmasi pendaftaran masuk antrean pengiriman WhatsApp." });
  } catch (error) {
    console.error("WhatsApp registration delivery failed:", error);
    return response.status(502).json({ error: "WhatsApp belum berhasil mengirim konfirmasi. Periksa koneksi perangkat dan konfigurasi Fonnte." });
  }
}
