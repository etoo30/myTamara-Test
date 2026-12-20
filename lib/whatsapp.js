export async function sendRegistrationWhatsApp(registration) {
  const required = ["FONNTE_TOKEN"];
  const missing = required.filter((name) => !process.env[name]);
  if (missing.length) throw new Error(`Environment WhatsApp belum lengkap: ${missing.join(", ")}`);

  let phone = registration.whatsapp.replace(/\D/g, "");
  if (phone.startsWith("0")) phone = `62${phone.slice(1)}`;
  else if (phone.startsWith("8")) phone = `62${phone}`;
  if (!/^62\d{8,13}$/.test(phone)) {
    throw new Error("Masukkan nomor WhatsApp Indonesia yang valid, contoh 0812 3456 7890.");
  }

  const message = [
    `Halo ${registration.fullName},`,
    "",
    "Pendaftaran Sahabat Tamara kamu sudah kami terima.",
    "Tim MY TAMARA akan menghubungimu untuk informasi selanjutnya.",
  ].join("\n");
  const body = new FormData();
  body.set("target", phone);
  body.set("message", message);
  body.set("countryCode", "0");
  body.set("connectOnly", "true");

  const response = await fetch("https://api.fonnte.com/send", {
    method: "POST",
    headers: { Authorization: process.env.FONNTE_TOKEN },
    body,
    signal: AbortSignal.timeout(20_000),
  });

  const result = await response.json().catch(() => ({}));
  if (!response.ok || result.status !== true) {
    const detail = result.reason || result.detail || `Fonnte mengembalikan HTTP ${response.status}.`;
    throw new Error(detail);
  }
  return result;
}
