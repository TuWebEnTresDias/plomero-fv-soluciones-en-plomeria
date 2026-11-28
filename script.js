const menu = document.querySelector(".nav-menu");

if (menu) {
  const mobile = window.matchMedia("(max-width: 900px)");
  const syncMenu = () => {
    if (mobile.matches) menu.removeAttribute("open");
    else menu.setAttribute("open", "");
  };

  syncMenu();
  if (mobile.addEventListener) mobile.addEventListener("change", syncMenu);
  else mobile.addListener(syncMenu);

  menu.querySelectorAll(".main-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      if (mobile.matches) menu.removeAttribute("open");
    });
  });
}
