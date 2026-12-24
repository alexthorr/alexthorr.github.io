/**
 * Configuración central de Bioquímica FM (https://alexthorr.github.io/)
 * =====================================================================
 * INSTRUCCIÓN RÁPIDA:
 * 1. Sustituye "52XXXXXXXXXX" en `whatsappPhone` por tu número real en formato
 *    internacional SIN signos (+), espacios ni guiones.
 *    Ejemplo México: "525512345678" (código de país 52 + 10 dígitos).
 * 2. Si creas una Comunidad de WhatsApp para avisos de YouTube y kits .pse,
 *    pega el enlace de invitación en `whatsappCommunityUrl`. Si lo dejas vacío,
 *    el botón enviará un mensaje directo a tu WhatsApp pidiendo acceso.
 */
window.BIOQUIMICA_FM_CONFIG = {
  brand: "Bioquímica FM",
  instructor: "Alejandro Hernández Herrera",

  // === CONFIGURACIÓN ACTIVA DE WHATSAPP ===
  whatsappPhone: "528715834513",

  // Enlace de invitación a la Comunidad de WhatsApp de Bioquímica FM
  whatsappCommunityUrl: "https://chat.whatsapp.com/Lwe2mREF8SSLphsebGJ4B6",

  // Redes sociales verificadas
  socials: {
    youtube: "https://www.youtube.com/@alexhernandezherrera5198",
    tiktok: "https://www.tiktok.com/@alex3104hd",
    instagram: "https://www.instagram.com/alexqb31/",
    linkedin: "https://www.linkedin.com/in/alejandro-hern%C3%A1ndez-herrera31/"
  },

  // Datos del Taller Intensivo de 16 h (editables en un solo lugar)
  taller: {
    nombre: "Bioquímica Estructural Computacional Aplicada a Resistencia Antimicrobiana",
    duracion: "16 horas (8 sesiones de 2 h)",
    modalidad: "En vivo por Google Meet + grabaciones incluidas",
    inicio: "Viernes 8 de enero (del 8 al 30 de enero)",
    horario: "Viernes y sábado, 6:00 – 8:00 p. m. (hora del centro de México)",
    precio: "$1,200 MXN"
  },

  // Mensajes prellenados de WhatsApp por botón
  waMessages: {
    inscripcion:
      "Hola Alejandro, vengo de la página de Bioquímica FM y quiero inscribirme al Taller Intensivo de Bioquímica Estructural Computacional (16 h, $1,200 MXN, inicio viernes 8 de enero). ¿Me compartes los datos para apartar mi lugar?",
    dudas:
      "Hola Alejandro, vi el Taller de Bioquímica Estructural Computacional (16 h) en Bioquímica FM y tengo una duda antes de inscribirme:",
    docking:
      "Hola Alejandro, me interesa anotarme a la lista de espera de la próxima edición del Curso de Docking Molecular y ProLIF de Bioquímica FM.",
    comunidad:
      "Hola Alejandro, vengo de tus videos de Bioquímica FM y quiero unirme a la comunidad gratuita para recibir avisos de nuevos episodios y los kits .pse de PyMOL."
  }
};

(function initBioquimicaFM() {
  const cfg = window.BIOQUIMICA_FM_CONFIG;

  function buildWaUrl(key) {
    if (key === "comunidad" && cfg.whatsappCommunityUrl) {
      return cfg.whatsappCommunityUrl;
    }
    const text = encodeURIComponent(cfg.waMessages[key] || cfg.waMessages.dudas);
    const phone = String(cfg.whatsappPhone || "").replace(/[^0-9]/g, "");
    if (!phone || phone.includes("X")) {
      return `https://wa.me/${cfg.whatsappPhone}?text=${text}`;
    }
    return `https://wa.me/${phone}?text=${text}`;
  }

  document.addEventListener("DOMContentLoaded", () => {
    // 1. Conectar botones de WhatsApp
    document.querySelectorAll("[data-wa]").forEach((el) => {
      const key = el.getAttribute("data-wa");
      el.setAttribute("href", buildWaUrl(key));
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    });

    // 2. Acordeones (módulos y preguntas frecuentes)
    document.querySelectorAll(".accordion-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".accordion-item");
        const isOpen = item.classList.contains("open");
        btn.setAttribute("aria-expanded", String(!isOpen));
        item.classList.toggle("open", !isOpen);
      });
    });

    // 3. Lightbox para renders PyMOL 300 dpi
    const lightbox = document.getElementById("imgLightbox");
    if (lightbox) {
      const lbImg = lightbox.querySelector("img");
      const lbCap = lightbox.querySelector(".lightbox-caption");
      const closeBtn = lightbox.querySelector(".lightbox-close");

      document.querySelectorAll("[data-lightbox]").forEach((trigger) => {
        trigger.addEventListener("click", () => {
          lbImg.src = trigger.getAttribute("data-lightbox");
          lbImg.alt = trigger.getAttribute("data-caption") || "";
          lbCap.textContent = trigger.getAttribute("data-caption") || "";
          lightbox.classList.add("active");
          document.body.style.overflow = "hidden";
        });
      });

      const closeLightbox = () => {
        lightbox.classList.remove("active");
        document.body.style.overflow = "";
      };

      closeBtn.addEventListener("click", closeLightbox);
      lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && lightbox.classList.contains("active")) {
          closeLightbox();
        }
      });
    }
  });
})();
