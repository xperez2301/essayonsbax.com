const form = document.querySelector("[data-quote-form]");
const mailtoLink = document.querySelector("[data-quote-mailto]");
const errorNote = document.querySelector("[data-quote-error]");
const note = document.querySelector("[data-quote-note]");

function quoteMailto(formNode) {
  const data = new FormData(formNode);
  const lines = [
    "Quote request",
    "",
    `Name: ${data.get("name") || ""}`,
    `Company: ${data.get("company") || ""}`,
    `Phone: ${data.get("phone") || ""}`,
    `Email: ${data.get("email") || ""}`,
    `Service needed: ${data.get("service") || ""}`,
    `Pickup area: ${data.get("pickup") || ""}`,
    `Delivery area: ${data.get("delivery") || ""}`,
    `Details: ${data.get("details") || ""}`,
  ];
  return `mailto:dispatch@essayonsbax.com?subject=${encodeURIComponent("Quote request - Essayons Bax")}&body=${encodeURIComponent(lines.join("\n"))}`;
}

if (form && mailtoLink) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const phone = String(new FormData(form).get("phone") || "").trim();
    const email = String(new FormData(form).get("email") || "").trim();
    if (!phone && !email) {
      if (errorNote) errorNote.hidden = false;
      form.querySelector("#q_phone")?.focus();
      return;
    }
    if (errorNote) errorNote.hidden = true;

    const href = quoteMailto(form);
    mailtoLink.href = href;
    if (note) note.style.display = "block";
    window.location.href = href;
  });
}
