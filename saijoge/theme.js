// 밝은 화면과 어두운 화면. 고른 적이 없으면 기기 설정을 따르고, 고르면 이 브라우저에 기억한다
(() => {
  const root = document.documentElement;
  const system = matchMedia("(prefers-color-scheme: dark)");
  const saved = () => {
    // 저장을 막아 둔 브라우저에서는 기기 설정을 따른다
    try { return localStorage.getItem("saijoge-theme"); } catch { return null; }
  };
  const show = (theme) => {
    root.dataset.theme = theme;
    document.querySelector(".theme")?.setAttribute("aria-label", theme === "dark" ? "밝은 화면으로 바꾸기" : "어두운 화면으로 바꾸기");
  };
  const apply = () => show(saved() ?? (system.matches ? "dark" : "light"));

  apply();
  system.addEventListener("change", apply);
  // 글을 다 읽은 뒤 버튼 이름을 맞추고, 뒤로 가기로 돌아왔을 때도 고른 화면을 따른다
  addEventListener("DOMContentLoaded", apply);
  addEventListener("pageshow", (e) => e.persisted && apply());
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".theme")) return;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("saijoge-theme", next); } catch {}
    show(next);
  });
})();
