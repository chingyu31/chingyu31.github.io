const menuButton = document.querySelector(".menu-toggle");
const siteMenu = document.querySelector(".site-menu");
const backToTopButton = document.querySelector(".back-to-top");

// 切換手機版導覽選單的展開狀態。
menuButton.addEventListener("click", () => {
  const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isExpanded));
  menuButton.setAttribute("aria-label", isExpanded ? "開啟導覽選單" : "關閉導覽選單");
  siteMenu.hidden = isExpanded;
});

// 選取導覽項目後收合選單，讓使用者回到頁面內容。
siteMenu.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    siteMenu.hidden = true;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "開啟導覽選單");
  }
});

// 將頁面平滑捲回頂端。
backToTopButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
