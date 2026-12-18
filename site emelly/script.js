/* ========================================
   EMELLY PEDROSO — CONFIGURAÇÕES
======================================== */

// Preencha com seus dados reais.
const CONTACT = {
  whatsapp: "", // Ex.: 5511999999999
  email: "",    // Ex.: contato@seudominio.com

  instagram: "", // Ex.: https://instagram.com/seuusuario
  linkedin: "",  // Ex.: https://linkedin.com/in/seuusuario
  github: ""     // Ex.: https://github.com/seuusuario
};

/* ========================================
   MENU RESPONSIVO
======================================== */

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton?.addEventListener("click", () => {
  const aberto =
    menuButton.getAttribute("aria-expanded") === "true";

  menuButton.setAttribute(
    "aria-expanded",
    String(!aberto)
  );

  menuButton.setAttribute(
    "aria-label",
    aberto ? "Abrir menu" : "Fechar menu"
  );

  navLinks?.classList.toggle("is-open", !aberto);
});

// Fecha o menu ao selecionar uma seção.
navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");

    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Abrir menu");
  });
});

/* ========================================
   ANO AUTOMÁTICO NO RODAPÉ
======================================== */

const yearElement = document.querySelector("#year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

/* ========================================
   WHATSAPP
======================================== */

const whatsappLink = document.querySelector("#whatsapp-link");

if (whatsappLink) {
  if (CONTACT.whatsapp) {
    whatsappLink.href =
      `https://wa.me/${CONTACT.whatsapp}`;

    whatsappLink.target = "_blank";
    whatsappLink.rel = "noopener noreferrer";
  } else {
    whatsappLink.addEventListener("click", (event) => {
      event.preventDefault();

      alert(
        "Adicione seu número de WhatsApp no arquivo script.js."
      );
    });
  }
}

/* ========================================
   E-MAIL
======================================== */

const emailLink = document.querySelector("#email-link");

if (emailLink) {
  if (CONTACT.email) {
    emailLink.href = `mailto:${CONTACT.email}`;
  } else {
    emailLink.addEventListener("click", (event) => {
      event.preventDefault();

      alert(
        "Adicione seu e-mail no arquivo script.js."
      );
    });
  }
}

/* ========================================
   REDES SOCIAIS
======================================== */

document.querySelectorAll("[data-social]").forEach((link) => {
  const rede = link.dataset.social;
  const url = CONTACT[rede];

  if (url) {
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } else {
    link.addEventListener("click", (event) => {
      event.preventDefault();

      alert(
        `Configure seu perfil de ${rede} no arquivo script.js.`
      );
    });
  }
});

/* ========================================
   ANIMAÇÕES AO ROLAR A PÁGINA
======================================== */

const elementos = document.querySelectorAll(".reveal");

const reduzirMovimento = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if ("IntersectionObserver" in window && !reduzirMovimento) {
  const observador = new IntersectionObserver(
    (entradas, observer) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("is-visible");
          observer.unobserve(entrada.target);
        }
      });
    },
    {
      threshold: 0.12
    }
  );

  elementos.forEach((elemento) => {
    observador.observe(elemento);
  });
} else {
  elementos.forEach((elemento) => {
    elemento.classList.add("is-visible");
  });
}