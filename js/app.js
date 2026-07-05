const preloader = document.getElementById("preloader");
const header = document.getElementById("header");
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
const cursor = document.getElementById("cursor");

document.body.classList.add("lock");

window.addEventListener("load", () => {
  setTimeout(() => {
    preloader.classList.add("hide");
    document.body.classList.remove("lock");
  }, 650);
});

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 50);
});

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

if (window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener("mousemove", e => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
  });

  document.querySelectorAll("a, button, .magnetic").forEach(el => {
    el.addEventListener("mouseenter", () => cursor.classList.add("grow"));
    el.addEventListener("mouseleave", () => cursor.classList.remove("grow"));
  });
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("show");
  });
}, { threshold: 0.13 });

document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");
const menuPhoto = document.getElementById("menuPhoto");
const menuNumber = document.getElementById("menuNumber");
const menuCaption = document.getElementById("menuCaption");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    panels.forEach(p => p.classList.remove("active"));

    const target = tab.dataset.panel;
    tab.classList.add("active");
    document.getElementById(target).classList.add("active");

    menuPhoto.classList.add("fade");
    setTimeout(() => {
      menuPhoto.src = tab.dataset.image;
      menuNumber.textContent = tab.dataset.number;
      menuCaption.textContent = tab.dataset.caption;
      menuPhoto.classList.remove("fade");
    }, 190);
  });
});

const parallaxTargets = document.querySelectorAll(".hero-fallback, .cinematic-bg");
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  parallaxTargets.forEach((el, index) => {
    el.style.transform = `translateY(${y * (index === 0 ? 0.06 : 0.035)}px) scale(1.08)`;
  });
});
