const list = document.getElementById("list");
const summary = document.getElementById("summary");

const PRIORITY_TEXT = { 1: "было бы неплохо", 2: "очень хочу", 3: "мечта" };

function renderList() {
  // Показываем все желания, сверху самые желанные
  const shown = [...WISHES].sort((a, b) => b.priority - a.priority);

  list.innerHTML = "";
  shown.forEach(w => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="emoji"></div>
      <h2></h2>
      <p class="note"></p>
      <div class="bottom">
        <span class="price"></span>
        <span class="stars"></span>
      </div>`;
    card.querySelector(".emoji").textContent = w.emoji || "🎁";
    card.querySelector("h2").textContent = w.title;
    card.querySelector(".note").textContent = w.note || "";
    // Если цены нет (price: null) — показываем «…»
    card.querySelector(".price").textContent = w.price ? `~${w.price} €` : "…";
    const stars = card.querySelector(".stars");
    stars.textContent = "★".repeat(w.priority || 1);
    stars.title = PRIORITY_TEXT[w.priority || 1];

    // Кнопка появляется, только если ссылка вписана
    if (w.link) {
      const a = document.createElement("a");
      a.target = "_blank";
      a.href = w.link;
      a.textContent = "Посмотреть →";
      card.appendChild(a);
    }

    list.appendChild(card);
  });

  // Желания без цены в сумму не попадают
  const total = shown.reduce((sum, w) => sum + (w.price || 0), 0);
  summary.textContent = `Желаний: ${shown.length} · примерно ${total} €`;
}

renderList();
