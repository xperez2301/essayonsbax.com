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
      lines.push(`${fieldLabel(formNode, name)}: yes`);
      continue;
    }
    const text = String(value).trim();
    if (text) lines.push(`${fieldLabel(formNode, name)}: ${text}`);
  }
  return lines;
}

document.querySelectorAll("form[data-inquiry-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const subject = form.getAttribute("data-inquiry-subject") || "Essayons Bax inquiry";
    const body = [
      "Essayons Bax inquiry",
      "",
      ...formLines(form),
      "",
      `Source: ${window.location.href}`,
    ].join("\n");
    const note = form.querySelector(".form-note");
    if (note) note.style.display = "block";
    window.location.href = `mailto:dispatch@essayonsbax.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
});
