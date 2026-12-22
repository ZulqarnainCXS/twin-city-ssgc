// Add the verified company WhatsApp number in international format, digits only.
// Example: 923001234567. Leave blank until the official number is confirmed.
const WHATSAPP_NUMBER = "";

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
  const note = document.querySelector("#form-note");
  if (!WHATSAPP_NUMBER) {
    note.textContent = "The enquiry form is ready. The official WhatsApp number must be added before messages can be sent. Please contact the company through its confirmed contact channel.";
    note.setAttribute("role", "status");
    return;
  }

  const form = new FormData(event.currentTarget);
  const message = [
    "Twin City SSGC — Security Enquiry",
    "",
    "Name: " + form.get("name"),
    "Phone: " + form.get("phone"),
    "Requirement: " + form.get("service"),
    "Details: " + (form.get("details") || "Not provided")
  ].join("\n");

  window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
});