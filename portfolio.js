// CURSOR
const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});

// TYPING
new Typed("#typing", {
  strings: ["Web Developer", "Frontend Developer", "Full Stack Learner"],
  typeSpeed: 50,
  backSpeed: 30,
  loop: true
});

// SCROLL
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// AOS
AOS.init();

// TILT
VanillaTilt.init(document.querySelectorAll(".card"), {
  max: 15,
  speed: 400,
  glare: true,
  "max-glare": 0.3
});

// SKILL BAR ANIMATION ON SCROLL
const bars = document.querySelectorAll(".bar span");

window.addEventListener("scroll", () => {
  bars.forEach(bar => {
    const position = bar.getBoundingClientRect().top;

    if (position < window.innerHeight - 50) {
      const value = bar.dataset.width;
      bar.style.width = value;
    }
  });
});

window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  loader.style.opacity = 0;
  loader.style.pointerEvents = "none";
  setTimeout(() => loader.style.display = "none", 500);
});

let skillsAnimated = false;

window.addEventListener("scroll", () => {
  const skillsSection = document.getElementById("skills");
  if (!skillsAnimated && skillsSection.getBoundingClientRect().top < window.innerHeight - 50) {
    bars.forEach(bar => {
      bar.style.width = bar.dataset.width;
    });
    skillsAnimated = true; // Only animate once
  }
});