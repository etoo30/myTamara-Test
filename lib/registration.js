export function readRegistration(body = {}) {
  const fullName = stringValue(body.fullName);
  const whatsapp = stringValue(body.whatsapp);
  const email = stringValue(body.email);
  const city = stringValue(body.city);
  const reason = stringValue(body.reason);
  const consent = body.consent === true || ["yes", "true", "1", "on"].includes(body.consent);
  const errors = {};

  if (!fullName || fullName.length > 120) errors.fullName = "Nama wajib diisi (maksimal 120 karakter).";
  if (!whatsapp || whatsapp.length > 30) errors.whatsapp = "Nomor WhatsApp wajib diisi (maksimal 30 karakter).";
  if (email && (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
    errors.email = "Format email tidak valid.";
  }
  if (!city || city.length > 80) errors.city = "Kota wajib diisi (maksimal 80 karakter).";
  if (reason.length > 1000) errors.reason = "Alasan maksimal 1000 karakter.";
  if (!consent) errors.consent = "Persetujuan diperlukan untuk mengirim pendaftaran.";

  return {
    errors,
    registration: { fullName, whatsapp, email, city, reason },
  };
}

function stringValue(value) {
  return typeof value === "string" ? value.trim() : "";
}
