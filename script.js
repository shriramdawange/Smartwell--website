// IMPORTANT: Replace this placeholder with Smartwell's verified WhatsApp number.
// Use international format without +, spaces or punctuation, e.g. 919876543210.
const SMARTWELL_WHATSAPP_NUMBER = "910000000000";

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "×" : "☰";
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
  if (menuButton) menuButton.textContent = "☰";
}));

document.querySelectorAll("[data-service]").forEach(link => {
  link.addEventListener("click", () => {
    const select = document.querySelector("#serviceSelect");
    if (select) select.value = link.dataset.service;
  });
});

const toast = document.querySelector("#toast");
let toastTimer;
function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 3500);
}

function openWhatsApp(message) {
  if (!/^\d{10,15}$/.test(SMARTWELL_WHATSAPP_NUMBER) || SMARTWELL_WHATSAPP_NUMBER === "910000000000") {
    showToast("Demo mode: add Smartwell's verified WhatsApp number in script.js to enable chat.");
    return;
  }
  const url = "https://wa.me/" + SMARTWELL_WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
  window.open(url, "_blank", "noopener,noreferrer");
}

document.querySelector("#whatsappFloat")?.addEventListener("click", event => {
  event.preventDefault();
  openWhatsApp("Hello Smartwell, I would like to know more about your education consultancy services.");
});

document.querySelector("#enquiryForm")?.addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const message = [
    "Hello Smartwell! I would like to make an enquiry.",
    "",
    "Name: " + data.get("name"),
    "Phone / WhatsApp: " + data.get("phone"),
    "Interested in: " + data.get("service"),
    "Message: " + (data.get("message") || "I would like to discuss this service.")
  ].join("\n");
  openWhatsApp(message);
});

document.querySelector("#year").textContent = new Date().getFullYear();