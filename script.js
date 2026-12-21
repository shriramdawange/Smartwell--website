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

// Accessible admissions enquiry popup. Uses the two uploaded pathway posters;
// sessionStorage prevents it reopening after the visitor closes it in this tab.
(() => {
  const popup = document.querySelector("#admissionsPopup");
  const closeButton = document.querySelector("#closeAdmissionsPopup");
  if (!popup || !closeButton) return;

  let previousFocus = null;
  let popupTimer = null;

  const openPopup = () => {
    if (popup.classList.contains("is-open")) return;
    previousFocus = document.activeElement;
    popup.classList.add("is-open");
    popup.setAttribute("aria-hidden", "false");
    document.body.classList.add("popup-open");
    closeButton.focus();
  };

  const closePopup = () => {
    popup.classList.remove("is-open");
    popup.setAttribute("aria-hidden", "true");
    document.body.classList.remove("popup-open");
    try { sessionStorage.setItem("smartwellAdmissionsPopupDismissed", "1"); } catch (_) {}
    if (previousFocus && typeof previousFocus.focus === "function") previousFocus.focus();
  };

  closeButton.addEventListener("click", closePopup);
  popup.addEventListener("click", event => {
    if (event.target === popup) closePopup();
  });
  popup.querySelectorAll("[data-service]").forEach(link => {
    link.addEventListener("click", () => {
      closePopup();
    });
  });
  document.addEventListener("keydown", event => {
    if (!popup.classList.contains("is-open")) return;
    if (event.key === "Escape") closePopup();
    if (event.key === "Tab") {
      const focusable = [...popup.querySelectorAll("a[href], button:not([disabled])")];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault(); first.focus();
      }
    }
  });

  let alreadyDismissed = false;
  try { alreadyDismissed = sessionStorage.getItem("smartwellAdmissionsPopupDismissed") === "1"; } catch (_) {}
  if (!alreadyDismissed) popupTimer = window.setTimeout(openPopup, 9000);
  window.addEventListener("pagehide", () => window.clearTimeout(popupTimer), { once: true });
})();
