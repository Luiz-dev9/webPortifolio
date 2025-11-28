const link = document.getElementById("main-css");
const icon = document.getElementsByClassName("theme-icon")[0];
let dark = false;

function toggleTheme() {
  dark = !dark;
  if (dark) {
    link.setAttribute("href", "assets/css/main-dark.css");
  } else {
    link.setAttribute("href", "assets/css/main-light.css");
  }

  let iconClass = dark ? "bi-moon-fill" : "bi-brightness-high";
  let iconRemoveClass = !dark ? "bi-moon-fill" : "bi-brightness-high";
  icon.classList.add(iconClass);
  if (icon.classList.contains(iconRemoveClass)) {
    icon.classList.remove(iconRemoveClass);
  }
}

