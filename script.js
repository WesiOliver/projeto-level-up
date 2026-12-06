const botaoTopo = document.querySelector(".voltar-topo");
const menuCollapse = document.querySelector("#menuPrincipal");
const linksMenu = document.querySelectorAll("#menuPrincipal .nav-link");
const elementoSaudacao = document.querySelector("#saudacaoDinamica");
const reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Saudação dinâmica no header conforme o horário local
function atualizarSaudacao() {
  if (!elementoSaudacao) return;

  const hora = new Date().getHours();
  let saudacao = "Boa noite";

  if (hora >= 5 && hora < 12) {
    saudacao = "Bom dia";
  } else if (hora >= 12 && hora < 18) {
    saudacao = "Boa tarde";
  }

  elementoSaudacao.textContent = `${saudacao}, seja bem-vindo(a) ao Level Up`;
}

atualizarSaudacao();

// Fecha o menu mobile automaticamente ao clicar em um link
linksMenu.forEach((link) => {
  link.addEventListener("click", () => {
    if (menuCollapse.classList.contains("show")) {
      const bsCollapse = bootstrap.Collapse.getOrCreateInstance(menuCollapse);
      bsCollapse.hide();
    }
  });
});

// Rolagem suave para o topo
function rolarParaTopo() {
  window.scrollTo({
    top: 0,
    behavior: reduzMovimento ? "auto" : "smooth"
  });
}

document.querySelector(".navbar-brand").addEventListener("click", (e) => {
  e.preventDefault();
  rolarParaTopo();
});

botaoTopo.addEventListener("click", rolarParaTopo);

window.addEventListener("scroll", () => {
  botaoTopo.classList.toggle("visivel", window.scrollY > 400);
});

// Animação de entrada suave ao rolar a página
const itensReveal = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("entrou");
          observador.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  itensReveal.forEach((item) => observador.observe(item));
} else {
  itensReveal.forEach((item) => item.classList.add("entrou"));
}

// Reprocessa os embeds do Instagram caso o script carregue depois do DOM
window.addEventListener("load", () => {
  if (window.instgrm && window.instgrm.Embeds) {
    window.instgrm.Embeds.process();
  }
});