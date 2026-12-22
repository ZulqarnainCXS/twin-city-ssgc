// Official company WhatsApp number, international format, digits only.
const WHATSAPP_NUMBER = "923065720518";

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

menuButton?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

document.querySelector("#enquiry-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const message = [
    "Twin City SSGC — Security Enquiry",
    "",
    "Name: " + form.get("name"),
    "Phone: " + form.get("phone"),
    "Requirement: " + form.get("service"),
    "Details: " + (form.get("details") || "Not provided")
  ].join("\n");

  const whatsappUrl = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
  const opened = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  const note = document.querySelector("#form-note");
  if (!opened) {
    note.textContent = "Your browser blocked the WhatsApp window. Please allow pop-ups and submit again, or message us directly on WhatsApp.";
    note.setAttribute("role", "status");
  } else {
    note.textContent = "Your enquiry has been prepared in WhatsApp. Please review and press Send to submit it.";
    note.setAttribute("role", "status");
  }
});
