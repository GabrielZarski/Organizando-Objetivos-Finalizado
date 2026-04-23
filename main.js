// BOTÕES E ABAS
const botoes = document.querySelectorAll(".botao");
const textos = document.querySelectorAll(".aba-conteudo");

botoes.forEach((botao, i) => {
  botao.addEventListener("click", () => {
    botoes.forEach(b => b.classList.remove("ativo"));
    textos.forEach(t => t.classList.remove("ativo"));

    botao.classList.add("ativo");
    textos[i].classList.add("ativo");
  });
});


// CRONÔMETRO
const contadores = document.querySelectorAll(".contador");

const tempoObjetivo1 = new Date("2026-06-05T00:00:00");
const tempoObjetivo2 = new Date("2026-10-05T00:00:00");
const tempoObjetivo3 = new Date("2026-12-30T00:00:00");
const tempoObjetivo4 = new Date("2026-12-01T00:00:00");

const tempos = [
  tempoObjetivo1,
  tempoObjetivo2,
  tempoObjetivo3,
  tempoObjetivo4
];

function atualizaCronometro() {
  for (let i = 0; i < contadores.length; i++) {
    const tempo = calculaTempo(tempos[i]);

    document.getElementById("dias" + i).textContent = tempo[0];
    document.getElementById("horas" + i).textContent = tempo[1];
    document.getElementById("min" + i).textContent = tempo[2];
    document.getElementById("seg" + i).textContent = tempo[3];
  }
}

function comecaCronometro() {
  atualizaCronometro();
  setInterval(atualizaCronometro, 1000);
}


// FUNÇÃO DE CÁLCULO
function calculaTempo(tempoObjetivo) {
  const tempoAtual = new Date();
  const tempoFinal = tempoObjetivo - tempoAtual;

  let segundos = Math.floor(tempoFinal / 1000);
  let minutos = Math.floor(segundos / 60);
  let horas = Math.floor(minutos / 60);
  let dias = Math.floor(horas / 24);

  segundos %= 60;
  minutos %= 60;
  horas %= 24;

  if (tempoFinal > 0) {
    return [dias, horas, minutos, segundos];
  } else {
    return [0, 0, 0, 0];
  }
}


// GARANTE QUE O HTML CARREGOU
document.addEventListener("DOMContentLoaded", comecaCronometro);