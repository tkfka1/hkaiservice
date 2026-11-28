/* Demo only: fake streaming assistant for the example pages. Not part of the design system.
   Shows the pattern a real app should follow:
   - append the user turn immediately
   - set aria-busy on the streaming message, announce start/end once (not every token)
   - swap Send for Stop while generating; keep a stopped answer readable */
(() => {
  "use strict";
  const REPLIES = [
    "확인한 문서 기준으로 정리하면, 이번 분기 변화의 대부분은 계약 일정에서 나왔습니다. 수치가 서로 다른 문서는 원본 표를 함께 보시는 것이 좋습니다.",
    "관련 문서 3개에서 근거를 찾았습니다. 공공 부문 계약은 8월과 9월에 집중되어 있고, 계약 금액 합계는 약 41억 원입니다.",
    "두 수치는 집계 기준이 다릅니다. 마케팅 대시보드는 30일 활성 사용자를, 재무 보고서는 유료 구독자를 분모로 사용합니다.",
  ];

  function init() {
    const form = document.getElementById("composer");
    const log = document.querySelector("[data-hk-chat-log]");
    if (!form || !log) return;
    const input = form.querySelector("[data-hk-composer-input]");
    const send = form.querySelector("[data-demo-send]");
    const sendIcon = send.innerHTML;
    let timer = null, current = null, turn = 0;

    const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };

    function stop(label = "응답을 멈췄습니다") {
      clearInterval(timer);
      clearTimeout(timer);
      timer = null;
      if (current) {
        current.removeAttribute("aria-busy");
        if (label === "응답을 멈췄습니다") {
          const m = current.querySelector(".hk-msg__meta");
          m.hidden = false;
          m.textContent = "멈춤";
          current.querySelector(".hk-typing")?.remove();
        }
        current = null;
      }
      send.type = "submit";
      send.setAttribute("aria-label", "보내기");
      send.innerHTML = sendIcon;
      HK.announce(label);
    }

    function reply() {
      const text = REPLIES[turn++ % REPLIES.length];
      const msg = el("article", "hk-msg hk-msg--assistant");
      msg.setAttribute("aria-label", "어시스턴트 답변");
      msg.setAttribute("aria-busy", "true");
      const meta = el("div", "hk-msg__meta");
      meta.hidden = true;
      const body = el("div", "hk-msg__body hk-prose");
      body.innerHTML = '<span class="hk-typing" aria-hidden="true"><span></span><span></span><span></span></span>';
      const p = el("p");
      msg.append(meta, body);
      log.append(msg);
      current = msg;
      HK.announce("답변을 작성하고 있습니다");

      send.type = "button";
      send.setAttribute("aria-label", "응답 멈추기");
      send.innerHTML = '<svg class="hk-icon" aria-hidden="true"><use href="#i-stop"/></svg>';

      const words = text.split(" ");
      let i = 0;
      const tick = () => {
        if (!p.isConnected) body.replaceChildren(p); // first token replaces the typing dots
        // Batch several words per tick instead of repainting per character.
        p.textContent = words.slice(0, (i += 2)).join(" ");
        if (i >= words.length) stop("답변을 완료했습니다");
      };
      // Simulate time to first token, then stream.
      timer = setTimeout(() => { if (current === msg) timer = setInterval(tick, 60); }, 700);
    }

    function submit(text) {
      if (!text.trim() || timer) return;
      const msg = el("article", "hk-msg hk-msg--user");
      msg.setAttribute("aria-label", "내 메시지");
      msg.append(el("div", "hk-msg__body", text.trim()));
      log.querySelector(".hk-chips")?.remove();
      log.append(msg);
      HK.expandSheet();
      HK.scrollChatToEnd();
      setTimeout(reply, 300);
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      submit(input.value);
      form.reset();
    });
    send.addEventListener("click", (e) => { if (timer) { e.preventDefault(); stop(); } });
    document.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-demo-prompt]");
      if (chip) submit(chip.textContent);
      const t = e.target.closest("[data-demo-toast]");
      if (t) HK.toast(t.dataset.demoToast);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
