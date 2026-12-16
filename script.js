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

// ==================== CAPTURA DE UTM / CAMPAÑA ====================
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"];
function captureUtm() {
  const params = new URLSearchParams(window.location.search);
  let found = false;
  UTM_KEYS.forEach((key) => {
    const value = params.get(key);
    const input = document.getElementById(key);
    if (input && value) {
      input.value = value;
      found = true;
      // Persistir en sessionStorage para evitar perderlo en navegación interna
      sessionStorage.setItem(`utm_${key}`, value);
    } else if (input && !value && sessionStorage.getItem(`utm_${key}`)) {
      input.value = sessionStorage.getItem(`utm_${key}`);
    }
  });
  const pageInput = document.getElementById("page_url");
  if (pageInput) pageInput.value = window.location.href;
  return found;
}
captureUtm();

// ==================== GESTIÓN DE COOKIES ====================
const COOKIE_CONSENT_KEY = "mrt_cookie_consent";

function getCookieBanner() { return document.getElementById("cookie-banner"); }
function getCookieAccept() { return document.getElementById("cookie-accept"); }
function getCookieReject() { return document.getElementById("cookie-reject"); }

function hasCookieConsent() {
  const val = sessionStorage.getItem(COOKIE_CONSENT_KEY);
  return val === "accepted" || val === "rejected";
}
function hideCookieBanner() {
  const banner = getCookieBanner();
  if (!banner) return;
  banner.classList.add("is-hiding");
  setTimeout(() => {
    banner.hidden = true;
    banner.style.display = "none";
    banner.setAttribute("aria-hidden", "true");
    banner.classList.remove("is-hiding");
  }, 350);
}
function setCookieConsent(type) {
  sessionStorage.setItem(COOKIE_CONSENT_KEY, type);
  hideCookieBanner();
  if (type === "accepted") {
    console.log("[MRT] Cookies aceptadas – píxeles activados");
  }
}

function initCookieBanner() {
  const banner = getCookieBanner();
  const accept = getCookieAccept();
  const reject = getCookieReject();

  if (!banner || !accept || !reject) return;

  if (hasCookieConsent()) {
    hideCookieBanner();
  } else {
    banner.hidden = false;
    banner.style.display = "block";
    banner.setAttribute("aria-hidden", "false");
  }

  accept.addEventListener("click", () => setCookieConsent("accepted"));
  reject.addEventListener("click", () => setCookieConsent("rejected"));
}

// Ejecutar cuando el DOM esté listo
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initCookieBanner);
} else {
  initCookieBanner();
}

// ==================== EVENTOS DE CTA (PÍXELES / ANALÍTICA) ====================
document.querySelectorAll("[data-event]").forEach((el) => {
  el.addEventListener("click", () => {
    const eventName = el.dataset.event;
    console.log(`[MRT] Evento CTA: ${eventName}`, { utm: captureUtm() });
    // Ejemplo: gtag('event', 'cta_click', { event_name: eventName });
    // Ejemplo: fbq('track', 'Lead');
  });
});

// ==================== FORMULARIO DE AGENDA CON VALIDACIÓN + MODAL ====================
const bookingForm = document.querySelector("#booking-form");
const successModal = document.getElementById("success-modal");
const modalClose = successModal ? successModal.querySelector(".modal-close") : null;

function showFieldError(fieldId, message) {
  const errorEl = document.getElementById(`error-${fieldId}`);
  const field = document.getElementById(fieldId);
  if (errorEl) errorEl.textContent = message;
  if (field) field.setAttribute("aria-invalid", message ? "true" : "false");
}
function clearFieldErrors() {
  ["experience", "motorcycle", "course"].forEach((id) => showFieldError(id, ""));
}

function openSuccessModal() {
  if (successModal) successModal.open = true;
}
function closeSuccessModal() {
  if (successModal) successModal.open = false;
}
if (modalClose) modalClose.addEventListener("click", closeSuccessModal);
if (successModal) {
  successModal.addEventListener("click", (e) => {
    if (e.target === successModal) closeSuccessModal();
  });
}

bookingForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  clearFieldErrors();

  let valid = true;
  const experience = document.getElementById("experience");
  const motorcycleRadios = document.querySelectorAll('input[name="motorcycle"]');
  const course = document.getElementById("course");

  if (!experience || !experience.value) {
    showFieldError("experience", "Selecciona tu nivel de experiencia.");
    valid = false;
  }
  const motorcycleSelected = Array.from(motorcycleRadios).some((r) => r.checked);
  if (!motorcycleSelected) {
    showFieldError("motorcycle", "Indica si cuentas con moto propia.");
    valid = false;
  }
  if (!course || !course.value) {
    showFieldError("course", "Selecciona un programa de interés.");
    valid = false;
  }

  if (!valid) return;

  // Rellenar UTM justo antes de enviar
  captureUtm();

  const formData = new FormData(bookingForm);
  const message = [
    "Hola, quiero consultar horarios en MRT School.",
    "",
    `Mi nivel actual: ${formData.get("experience")}`,
    `Moto propia: ${formData.get("motorcycle")}`,
    `Programa de interés: ${formData.get("course")}`,
    "",
    "¿Me pueden compartir información y disponibilidad?",
    "",
    `Origen: ${window.location.href}`,
    `UTM source: ${formData.get("utm_source") || "-"}`,
    `UTM medium: ${formData.get("utm_medium") || "-"}`,
    `UTM campaign: ${formData.get("utm_campaign") || "-"}`,
  ].join("\n");
  const whatsappUrl = `https://wa.me/529213114056?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");

  openSuccessModal();

  // Disparar evento de conversión (lead) para píxeles
  console.log("[MRT] Conversión: lead_agenda", {
    experience: formData.get("experience"),
    course: formData.get("course"),
    utm_source: formData.get("utm_source"),
    utm_medium: formData.get("utm_medium"),
    utm_campaign: formData.get("utm_campaign"),
  });
  // fbq('track', 'Lead');
  // gtag('event', 'generate_lead');
});

// Mantenemos el formulario de contacto existente (página /contacto/)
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
