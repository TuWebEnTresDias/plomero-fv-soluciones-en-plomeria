const menu = document.querySelector(".nav-menu");

if (menu) {
  menu.querySelectorAll(".main-nav a").forEach((link) => {
    link.addEventListener("click", () => menu.removeAttribute("open"));
  });
}
