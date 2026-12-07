// Mobile hamburger navigation toggle (extra credit feature)
// Shows/hides the nav list on small screens when the hamburger icon is tapped.

document.addEventListener("DOMContentLoaded", function () {
  const hamburger = document.getElementById("hamburger");
  const navList = document.querySelector("#primary-nav ul");

  if (!hamburger || !navList) return;

  hamburger.addEventListener("click", function () {
    const isOpen = navList.classList.toggle("is-open");
    hamburger.classList.toggle("is-open", isOpen);
    hamburger.setAttribute("aria-expanded", isOpen);
  });

  // Close the menu after a link is tapped
  navList.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      navList.classList.remove("is-open");
      hamburger.classList.remove("is-open");
      hamburger.setAttribute("aria-expanded", false);
    });
  });
});
