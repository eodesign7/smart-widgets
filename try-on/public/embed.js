(function () {
  "use strict";

  // Konfigurácia widgetu
  const config = {
    apiUrl: window.location.origin,
    version: "1.0.0",
  };

  // Inicializácia widgetu
  function initTryOnWidget(productId, options = {}) {
    const buttonId = `try-on-btn-${productId}`;
    const buttonText = options.buttonText || "Skúsiť na sebe";
    const buttonClass = options.buttonClass || "try-on-button";

    // Vytvorenie tlačidla
    function createButton() {
      const button = document.createElement("button");
      button.id = buttonId;
      button.className = buttonClass;
      button.textContent = buttonText;
      button.style.cssText = `
        padding: 12px 24px;
        background-color: #000;
        color: #fff;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        font-size: 16px;
        font-weight: 600;
        transition: all 0.2s;
      `;

      button.addEventListener("mouseenter", () => {
        button.style.backgroundColor = "#333";
      });

      button.addEventListener("mouseleave", () => {
        button.style.backgroundColor = "#000";
      });

      button.addEventListener("click", () => {
        openModal(productId);
      });

      return button;
    }

    // Otvorenie modalu
    function openModal(productId) {
      // Načítanie widget konfigurácie
      fetch(`${config.apiUrl}/api/widget?productId=${productId}`)
        .then((res) => res.json())
        .then((widgetConfig) => {
          // Vytvorenie iframe pre widget modal
          const iframe = document.createElement("iframe");
          iframe.src = `${config.apiUrl}/widget?productId=${productId}`;
          iframe.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            border: none;
            z-index: 999999;
            background: rgba(0, 0, 0, 0.5);
          `;

          // Zatvorenie modalu
          function closeModal() {
            document.body.removeChild(iframe);
            document.body.style.overflow = "";
          }

          iframe.addEventListener("load", () => {
            // Poslucháč pre správu o zatvorení
            window.addEventListener("message", (event) => {
              if (event.data === "close-try-on-modal") {
                closeModal();
              }
            });
          });

          document.body.appendChild(iframe);
          document.body.style.overflow = "hidden";

          // Zatvorenie na klik mimo
          iframe.addEventListener("click", (e) => {
            if (e.target === iframe) {
              closeModal();
            }
          });
        })
        .catch((error) => {
          console.error("Error loading widget:", error);
          alert("Nepodarilo sa načítať widget. Skúste to znova.");
        });
    }

    // Nájdenie existujúceho tlačidla alebo vytvorenie nového
    const existingButton = document.getElementById(buttonId);
    if (existingButton) {
      return existingButton;
    }

    const button = createButton();

    // Vloženie tlačidla do DOM
    if (options.container) {
      const container = document.querySelector(options.container);
      if (container) {
        container.appendChild(button);
      } else {
        console.warn(`Container ${options.container} not found`);
      }
    } else {
      // Predvolené umiestnenie - na konci body
      document.body.appendChild(button);
    }

    return button;
  }

  // Export API
  window.TryOnWidget = {
    init: initTryOnWidget,
    config,
  };

  // Auto-inicializácia ak je nastavený data-attribute
  document.addEventListener("DOMContentLoaded", () => {
    const elements = document.querySelectorAll("[data-try-on-product-id]");
    elements.forEach((element) => {
      const productId = element.getAttribute("data-try-on-product-id");
      if (productId) {
        initTryOnWidget(productId, {
          container: null,
          buttonText:
            element.getAttribute("data-try-on-button-text") || undefined,
        });
      }
    });
  });
})();
