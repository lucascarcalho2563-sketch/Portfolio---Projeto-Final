document.getElementById("year").textContent = new Date().getFullYear();

// ====== DADOS DOS TRABALHOS ======
const trabalhos = [
  { id: 1, titulo: "Projeto de Robótica – Automação com Sensores", descricao: "Protótipo com sensores e atuadores aplicado em ambiente educacional.", votos: 0 },
  { id: 2, titulo: "Sistema IoT – Aberuta e fechamento com tag", descricao: "Projeto IoT com coleta de dados e visualização em dashboard.", votos: 0 },
  { id: 3, titulo: "Foguete Nível 4 – Competição Nacional", descricao: "Medalha de ouro em competição nacional.", votos: 0 },
  { id: 4, titulo: "Direção de Imagem e Vídeo – SENAMUN", descricao: "Produção de vídeos do evento.", votos: 0 }
];

const voteItemsContainer = document.getElementById("vote-items-container");
const rankingList = document.getElementById("ranking-list");
const voteSound = document.getElementById("vote-sound");

// Som
function tocarSomVoto() {
  try {
    voteSound.currentTime = 0;
    voteSound.play();
  } catch {}
}

// Render dos botões
function renderVoteItems() {
  voteItemsContainer.innerHTML = "";
  trabalhos.forEach(trabalho => {
    const div = document.createElement("div");
    div.className = "vote-item";

    div.innerHTML = `
      <div>
        <div class="vote-item-title">${trabalho.titulo}</div>
        <div class="vote-item-desc">${trabalho.descricao}</div>
      </div>
      <button>Votar</button>
    `;

    div.querySelector("button").onclick = () => {
      votar(trabalho.id);
      tocarSomVoto();
    };

    voteItemsContainer.appendChild(div);
  });
}

// Ranking
function renderRanking() {
  rankingList.innerHTML = "";
  [...trabalhos].sort((a, b) => b.votos - a.votos).forEach((t, i) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span class="rank-pos">#${i + 1}</span>
      <span class="rank-title">${t.titulo}</span>
      <span class="rank-votes">${t.votos} voto(s)</span>
    `;
    rankingList.appendChild(li);
  });
}

function votar(id) {
  const trab = trabalhos.find(t => t.id === id);
  trab.votos++;
  renderRanking();
}

renderVoteItems();
renderRanking();

// ===== FORMULÁRIO =====
document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Mensagem enviada com sucesso! (Simulação)");
  e.target.reset();
});

// ===== ANIMAÇÃO =====
const animatedSections = document.querySelectorAll(".fade-up");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.18 });

animatedSections.forEach(el => observer.observe(el));
