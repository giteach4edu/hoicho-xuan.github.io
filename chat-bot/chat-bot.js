(() => {
  const chat = document.createElement("aside");
  chat.className = "fair-chat";
  chat.setAttribute("aria-label", "Hỏi nhanh Hội chợ Xuân");

  chat.innerHTML = `
    <section class="fair-chat-panel" id="fair-chat-panel"
             aria-labelledby="fair-chat-title" hidden>
      <div class="fair-chat-header">
        <h2 id="fair-chat-title">Hỏi nhanh Hội chợ Xuân</h2>
        <button type="button" class="fair-chat-close"
                aria-label="Đóng hộp chat">×</button>
      </div>

      <div class="fair-chat-body">
        <p>Chào bạn! Bạn muốn xem thông tin gì?</p>

        <div class="fair-chat-options">
          <button type="button" data-topic="hot">🔥 Món HOT</button>
          <button type="button" data-topic="restroom">🚻 Nhà vệ sinh</button>
          <button type="button" data-topic="hours">🕒 Giờ giấc hội chợ</button>
        </div>

        <div class="fair-chat-answer" aria-live="polite" hidden></div>
      </div>
    </section>

    <button type="button" class="fair-chat-launch"
            aria-label="Hỏi nhanh Hội chợ Xuân"
            aria-controls="fair-chat-panel" aria-expanded="false">
      <span aria-hidden="true">⚡</span>
<span>Hỏi nhanh</span>
    </button>
  `;

  document.body.append(chat);

  const panel = chat.querySelector(".fair-chat-panel");
  const launch = chat.querySelector(".fair-chat-launch");
  const close = chat.querySelector(".fair-chat-close");
  const answer = chat.querySelector(".fair-chat-answer");

  // Sửa hai câu này khi có thông tin chính thức.
  const responses = {
    restroom: "Vị trí nhà vệ sinh sẽ được cập nhật tại đây.",
    hours: "Lịch hội chợ sẽ được cập nhật theo thông báo của Ban tổ chức."
  };

  function setOpen(open) {
    panel.hidden = !open;
    launch.setAttribute("aria-expanded", String(open));
    (open ? close : launch).focus();
  }

  function showHotFoods() {
    const cards = document.querySelectorAll("#featured-list .featured-card");

    if (!cards.length) {
      answer.textContent = "Danh sách món nổi bật sẽ được cập nhật tại đây.";
      return;
    }

    cards.forEach(card => {
      const name = card.querySelector("strong");
      const details = name.nextElementSibling;
      const link = document.createElement("a");

      link.href = card.getAttribute("href");
      link.textContent = `${name.textContent} · ${details.textContent} →`;
      link.addEventListener("click", () => setOpen(false));

      answer.append(link);
    });
  }

  launch.addEventListener("click", () => setOpen(panel.hidden));
  close.addEventListener("click", () => setOpen(false));

  chat.addEventListener("keydown", event => {
    if (event.key === "Escape" && !panel.hidden) setOpen(false);
  });

  chat.querySelectorAll("[data-topic]").forEach(button => {
    button.addEventListener("click", () => {
      const topic = button.dataset.topic;
      answer.replaceChildren();
      answer.hidden = false;

      if (topic === "hot") {
        showHotFoods();
      } else {
        answer.textContent = responses[topic];
      }

      answer.scrollIntoView({ block: "nearest" });
    });
  });
})();
