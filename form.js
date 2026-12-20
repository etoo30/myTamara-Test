const form = document.querySelector("[data-registration-form]");

if (form) {
  const button = form.querySelector("[type=submit]");
  const status = form.querySelector("[data-form-status]");
  const originalButtonText = button.textContent;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.textContent = "Mengirim pendaftaran…";
    status.dataset.state = "loading";
    button.disabled = true;
    button.textContent = "Mengirim…";

    const data = Object.fromEntries(new FormData(form));
    data.consent = form.elements.consent.checked;
    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (result.fields) {
          for (const [name, message] of Object.entries(result.fields)) {
            const input = form.elements.namedItem(name);
            if (input) input.setAttribute("aria-invalid", "true");
            status.textContent = message;
          }
        }
        throw new Error(result.error || "Pengiriman gagal. Coba lagi.");
      }

      status.textContent = result.message || "Pendaftaran berhasil dikirim.";
      status.dataset.state = "success";
      form.reset();
      form.querySelectorAll('[aria-invalid="true"]').forEach((input) => input.removeAttribute("aria-invalid"));
    } catch (error) {
      status.textContent = error.message || "Tidak dapat menghubungi server. Coba lagi.";
      status.dataset.state = "error";
    } finally {
      button.disabled = false;
      button.textContent = originalButtonText;
    }
  });

  form.addEventListener("input", (event) => {
    if (event.target.matches("input, textarea")) event.target.removeAttribute("aria-invalid");
  });
}
