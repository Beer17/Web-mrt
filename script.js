const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Abrir menú" : "Cerrar menú");
    primaryNav.classList.toggle("is-open", !isOpen);
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menú");
      primaryNav.classList.remove("is-open");
    });
  });
}

const bookingForm = document.querySelector("#booking-form");

bookingForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;

  const formData = new FormData(bookingForm);
  const message = [
    "Hola, quiero consultar horarios en MRT School.",
    "",
    `Mi nivel actual: ${formData.get("experience")}`,
    `Moto propia: ${formData.get("motorcycle")}`,
    `Programa de interés: ${formData.get("course")}`,
    "",
    "¿Me pueden compartir información y disponibilidad?",
  ].join("\n");
  const whatsappUrl = `https://wa.me/529213114056?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

const contactForm = document.querySelector("#contact-form");

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  const formData = new FormData(contactForm);
  const message = [
    "Hola, quiero información de MRT School (desde formulario de contacto).",
    "",
    `Nombre: ${formData.get("nombre")}`,
    `Teléfono: ${formData.get("telefono")}`,
    `Correo: ${formData.get("correo") || "No proporcionado"}`,
    `Programa: ${formData.get("programa") || "No seleccionado"}`,
    `Mensaje: ${formData.get("mensaje")}`,
    "",
    "¿Me pueden responder por WhatsApp o teléfono?",
  ].join("\n");
  const whatsappUrl = `https://wa.me/529213114056?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

document.querySelectorAll(".course-select").forEach((button) => {
  button.addEventListener("click", () => {
    const courseSelect = document.querySelector("#course");
    if (!courseSelect) return;

    const requestedCourse = button.dataset.course;
    const matchingOption = Array.from(courseSelect.options).find(
      (option) => option.value === requestedCourse || option.text === requestedCourse,
    );
    if (matchingOption) courseSelect.value = matchingOption.value;
    document.querySelector("#agenda")?.scrollIntoView({ behavior: "smooth" });
    courseSelect.focus({ preventScroll: true });
  });
});

const yearElement = document.querySelector("#current-year");
if (yearElement) yearElement.textContent = String(new Date().getFullYear());

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}
