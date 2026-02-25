const navbar = document.getElementById("navbar");
const navLinks = document.querySelector("nav");
const burgerMenu = document.querySelector(".burger-menu img");

/*******Header backgroud*********/
window.addEventListener("scroll", () => {
  if (window.scrollY > 55) {
    navbar?.classList.add("scrolled");
  } else {
    navbar?.classList.remove("scrolled");
  }
});

/*******Drop down menu******/
burgerMenu?.addEventListener("click", () => {
  navLinks?.classList.toggle("active");
});

window.addEventListener("click", (e) => {
  if (e.target !== burgerMenu && e.target !== navLinks) {
    navLinks?.classList.remove("active");
  }
});
