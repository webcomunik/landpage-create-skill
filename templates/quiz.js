/*
 * Quiz multietapas com captura de lead.
 * Uso: definir QUIZ_CONFIG e incluir <div id="quiz"></div> na página.
 * Envia respostas e dados de captura para QUIZ_CONFIG.endpoint (webhook ou CRM).
 */
const QUIZ_CONFIG = {
  endpoint: "[WEBHOOK_OU_URL_DO_CRM]",
  questions: [
    {
      id: "porte",
      text: "[Pergunta de diagnóstico 1]",
      options: [
        { label: "[Opção A]", tag: "segmento_a" },
        { label: "[Opção B]", tag: "segmento_b" }
      ]
    },
    {
      id: "desafio",
      text: "[Pergunta de diagnóstico 2]",
      options: [
        { label: "[Opção A]", tag: "dor_a" },
        { label: "[Opção B]", tag: "dor_b" }
      ]
    }
    // adicionar de 4 a 7 perguntas no total
  ],
  captureTitle: "[Seu resultado personalizado está pronto]",
  captureCta: "[Ver meu resultado]",
  resultMessages: {
    segmento_a: "[Mensagem de resultado para o perfil A + CTA]",
    segmento_b: "[Mensagem de resultado para o perfil B + CTA]"
  }
};

(function () {
  const root = document.getElementById("quiz");
  if (!root) return;
  const answers = {};
  let step = 0;

  function progress() {
    const total = QUIZ_CONFIG.questions.length + 1;
    return Math.round((step / total) * 100);
  }

  function renderQuestion() {
    const q = QUIZ_CONFIG.questions[step];
    root.innerHTML = `
      <div style="height:6px;background:#e5e7eb;border-radius:4px;margin-bottom:24px;">
        <div style="height:6px;width:${progress()}%;background:#2563eb;border-radius:4px;"></div>
      </div>
      <h3 style="margin-bottom:16px;">${q.text}</h3>
      ${q.options.map((o, i) => `<button class="quiz-opt" data-i="${i}" style="display:block;width:100%;text-align:left;padding:14px;margin-bottom:10px;border:1px solid #d1d5db;border-radius:8px;background:#fff;cursor:pointer;">${o.label}</button>`).join("")}
    `;
    root.querySelectorAll(".quiz-opt").forEach(btn => {
      btn.addEventListener("click", () => {
        const opt = q.options[Number(btn.dataset.i)];
        answers[q.id] = opt.tag;
        step++;
        step < QUIZ_CONFIG.questions.length ? renderQuestion() : renderCapture();
      });
    });
  }

  function renderCapture() {
    root.innerHTML = `
      <div style="height:6px;background:#e5e7eb;border-radius:4px;margin-bottom:24px;">
        <div style="height:6px;width:100%;background:#2563eb;border-radius:4px;"></div>
      </div>
      <h3 style="margin-bottom:16px;">${QUIZ_CONFIG.captureTitle}</h3>
      <form id="quiz-form">
        <input name="nome" placeholder="Seu nome" required style="width:100%;padding:12px;margin-bottom:10px;border:1px solid #d1d5db;border-radius:8px;">
        <input name="email" type="email" placeholder="Seu melhor e-mail" required style="width:100%;padding:12px;margin-bottom:10px;border:1px solid #d1d5db;border-radius:8px;">
        <label style="font-size:.85rem;color:#6b7280;display:flex;gap:8px;margin-bottom:12px;">
          <input type="checkbox" required>
          <span>Aceito receber comunicações e li a política de privacidade (LGPD).</span>
        </label>
        <button type="submit" style="width:100%;padding:14px;background:#2563eb;color:#fff;border:0;border-radius:8px;font-weight:600;cursor:pointer;">${QUIZ_CONFIG.captureCta}</button>
      </form>
    `;
    document.getElementById("quiz-form").addEventListener("submit", async e => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(e.target).entries());
      const payload = { ...data, answers, tags: Object.values(answers), source: location.href, submitted_at: new Date().toISOString() };
      try {
        await fetch(QUIZ_CONFIG.endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      } catch (err) {
        console.error("Falha ao enviar lead", err);
      }
      renderResult();
    });
  }

  function renderResult() {
    const tag = Object.values(answers).find(t => QUIZ_CONFIG.resultMessages[t]) || Object.keys(QUIZ_CONFIG.resultMessages)[0];
    root.innerHTML = `<h3>${QUIZ_CONFIG.resultMessages[tag]}</h3>`;
  }

  renderQuestion();
})();
