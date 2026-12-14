document.addEventListener("DOMContentLoaded", () => {
  // Inicializa os ícones Lucide, se a biblioteca estiver disponível.
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Menu mobile
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("active");

      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute(
        "aria-label",
        isOpen ? "Fechar menu" : "Abrir menu"
      );
    });

    // Fecha o menu ao clicar em um link.
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Abrir menu");
      });
    });

    // Fecha o menu ao clicar fora dele.
    document.addEventListener("click", (event) => {
      if (
        nav.classList.contains("active") &&
        !nav.contains(event.target) &&
        !menuButton.contains(event.target)
      ) {
        nav.classList.remove("active");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Abrir menu");
      }
    });

    // Fecha o menu ao pressionar ESC.
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        nav.classList.remove("active");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Abrir menu");
      }
    });
  }

  // Fallback para imagens que não carregarem.
  document.querySelectorAll("img").forEach((image) => {
    image.addEventListener("error", () => {
      if (image.dataset.fallbackApplied) return;

      image.dataset.fallbackApplied = "true";

      image.src =
        "data:image/svg+xml;charset=UTF-8," +
        encodeURIComponent(`
          <svg xmlns="http://www.w3.org/2000/svg" width="800" height="500">
            <rect width="100%" height="100%" fill="#171717"/>
            <text x="50%" y="50%" fill="#c9a45c"
              font-size="24" text-anchor="middle"
              dominant-baseline="middle">
              Barbearia Bellas Art's
            </text>
          </svg>
        `);
    });
  });

  // Atualiza o ano automaticamente no rodapé.
  const yearElement = document.querySelector("[data-year]");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});