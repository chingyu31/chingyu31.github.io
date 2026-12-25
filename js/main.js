const app = document.querySelector(".page");
const fortune = document.querySelector(".fortune");
const fortuneDefault = document.querySelector(".fortune-default");
const fortuneResult = document.querySelector(".fortune-result");
const screens = {
  home: document.querySelector("#home-screen"),
  summary: document.querySelector("#result-summary"),
  layered: document.querySelector("#result-layered"),
};

// 切換導覽選單，並同步更新按鈕的無障礙狀態。
document.querySelectorAll(".menu-toggle").forEach((menuButton) => {
  const siteMenu = menuButton.closest(".site-header").querySelector(".site-menu");

  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    menuButton.setAttribute("aria-label", isExpanded ? "開啟導覽選單" : "關閉導覽選單");
    siteMenu.hidden = isExpanded;
  });

  siteMenu.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      siteMenu.hidden = true;
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "開啟導覽選單");
    }
  });
});

// 顯示指定畫面；保留擲筊結果時可用瀏覽器返回上一個流程狀態。
function showScreen(screenName, tossActive = false, updateHistory = true) {
  const target = screens[screenName] ? screenName : "home";
  app.dataset.screen = target;

  Object.entries(screens).forEach(([name, screen]) => {
    screen.hidden = name !== target;
  });

  fortuneDefault.hidden = target === "home" && tossActive;
  fortuneResult.hidden = target !== "home" || !tossActive;
  fortune.classList.toggle("is-tossing", target === "home" && tossActive);

  document.querySelectorAll(".menu-toggle").forEach((button) => {
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-label", "開啟導覽選單");
    button.closest(".site-header").querySelector(".site-menu").hidden = true;
  });

  if (updateHistory) {
    const hash = target === "home" ? (tossActive ? "#toss" : "#top") : `#result-${target}`;
    window.history.pushState({ screen: target, tossActive }, "", hash);
  }

  window.scrollTo({ top: 0, behavior: "auto" });
}

// 首頁按鈕顯示 Figma 聖杯元件的聖杯狀態。
document.querySelector("[data-toss-start]").addEventListener("click", () => {
  showScreen("home", true);
});

// 回到首頁時清除聖杯結果，讓求籤流程可以重新開始。
document.querySelectorAll("[data-toss-reset]").forEach((button) => {
  button.addEventListener("click", () => {
    if (!button.hasAttribute("data-screen-link")) showScreen("home", false);
  });
});

// 導覽及結果頁的 change 元件都使用同一個畫面切換流程。
document.addEventListener("click", (event) => {
  const link = event.target.closest("[data-screen-link]");
  if (!link) return;

  event.preventDefault();
  showScreen(link.dataset.screenLink, false);
});

// 返回頂端按鈕捲動目前顯示的畫面。
document.querySelectorAll(".back-to-top").forEach((button) => {
  button.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

// 使用瀏覽器返回或前進時還原求籤流程中的畫面狀態。
window.addEventListener("popstate", (event) => {
  const hashRoute = window.location.hash === "#result-layered"
    ? "layered"
    : window.location.hash === "#result-summary"
      ? "summary"
      : "home";
  const state = event.state || {};
  showScreen(state.screen || hashRoute, Boolean(state.tossActive), false);
});

// 頁面重新整理後，依網址回到對應的結果模式。
const initialRoute = window.location.hash === "#result-layered"
  ? "layered"
  : window.location.hash === "#result-summary"
    ? "summary"
    : "home";
showScreen(initialRoute, window.location.hash === "#toss", false);
