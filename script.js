document.addEventListener("DOMContentLoaded", () => {
  const casas = document.querySelectorAll(".casa");
  const status = document.getElementById("status");

  let jogadorAtual = "❌";
  let tabuleiro = ["", "", "", "", "", "", "", "", ""];
  let jogoAtivo = true;

  const combinacoesVitoria = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  casas.forEach((casa) => {
    casa.addEventListener("click", () => clicarCasa(casa));
  });

  function clicarCasa(casa) {
    const index = casa.dataset.index;

    if (tabuleiro[index] !== "" || !jogoAtivo) return;

    tabuleiro[index] = jogadorAtual;
    casa.textContent = jogadorAtual;

    if (jogadorAtual === "❌") {
      casa.classList.add("x");
    } else {
      casa.classList.add("o");
    }

    if (verificarVitoria()) {
      status.textContent = `🎉 Jogador ${jogadorAtual} venceu!`;
      jogoAtivo = false;
      return;
    }

    if (tabuleiro.every((c) => c !== "")) {
      status.textContent = "😐 Empate!";
      jogoAtivo = false;
      return;
    }

    jogadorAtual = jogadorAtual === "❌" ? "⭕" : "❌";
    status.textContent = `Vez do jogador ${jogadorAtual}`;
  }

  function verificarVitoria() {
    for (let combinacao of combinacoesVitoria) {
      if (combinacao.every((i) => tabuleiro[i] === jogadorAtual)) {
        destacarVitoria(combinacao);
        return true;
      }
    }
    return false;
  }

  function destacarVitoria(combinacao) {
    combinacao.forEach((i) => {
      casas[i].classList.add("vencedora");
    });
  }

  window.reiniciar = function () {
    jogadorAtual = "❌";
    tabuleiro = ["", "", "", "", "", "", "", "", ""];
    jogoAtivo = true;
    status.textContent = "Vez do jogador ❌";

    casas.forEach((casa) => {
      casa.textContent = "";
      casa.classList.remove("x", "o", "vencedora");
    });
  };
});

