const form = document.querySelector("[data-consent-form]");
const successNote = document.querySelector("[data-success-note]");

function fieldLabel(formNode, name) {
  const input = formNode.querySelector(`[name="${CSS.escape(name)}"]`);
  if (!input) return name;
  if (input.id) {
    const explicit = formNode.querySelector(`label[for="${CSS.escape(input.id)}"]`);
    if (explicit) return explicit.textContent.replace(/\*/g, "").trim();
  }
  const wrapping = input.closest("label");
  return wrapping ? wrapping.textContent.replace(/\s+/g, " ").trim() : name;
}

function formLines(formNode) {
  const payload = new FormData(formNode);
  const lines = [];
  const seen = new Set();
  for (const [name, value] of payload.entries()) {
    if (seen.has(name) || value instanceof File) continue;
    seen.add(name);
    const input = formNode.querySelector(`[name="${CSS.escape(name)}"]`);
    if (input && input.type === "checkbox") {
      lines.push(`${fieldLabel(formNode, name)}: checked`);
      continue;
    }
    const text = String(value).trim();
    if (text) lines.push(`${fieldLabel(formNode, name)}: ${text}`);
  }
  return lines;
}

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.reportValidity()) {
      return;
    }

    const subject = "SMS consent submission - Essayons Bax";
    const body = [
      "SMS consent submission",
      "ESSAYONS BAX RECOVERY & LOGISTICS LLC",
      "1-to-1 SMS from (979) 221-2292",
      "",
      ...formLines(form),
      "",
      "Consent checkbox: checked",
      "Consent source: https://essayonsbax.com/sms-consent.html",
    ].join("\n");

    if (successNote) {
      successNote.style.display = "block";
    }

    window.location.href = `mailto:dispatch@essayonsbax.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
