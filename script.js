/* ===============================
   DARK MODE TOGGLE
================================ */
const toggle = document.getElementById("themeToggle");
toggle?.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  toggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

/* ===============================
   SCROLL REVEAL ANIMATION
================================ */
const reveals = document.querySelectorAll(".reveal");
if(reveals.length>0){
  const observer = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold:0.2 });
  reveals.forEach(el=>observer.observe(el));
}

/* ===============================
   SCROLL DOWN BUTTON
================================ */
function scrollToSection(sectionId){
  const section=document.getElementById(sectionId);
  section?.scrollIntoView({behavior:"smooth"});
}

/* ===============================
   EMAILJS CONTACT FORM
================================ */

/* EMAILJS */
(function () {
  emailjs.init("gfL7Fn9yiA1mUy_c"); // from EmailJS dashboard
})();

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  emailjs.sendForm(
    "service_1ehw28m",
    "template_raf9rl6",
    this
  ).then(
    () => {
      alert("Message sent successfully! ✅");
      this.reset();
    },
    (error) => {
      alert("Failed to send message ❌");
      console.error(error);
    }
  );
});


/* ===============================
   PARTICLES BACKGROUND
================================ */
window.addEventListener("DOMContentLoaded", () => {
  tsParticles.load("tsparticles", {
    fpsLimit: 60,
    background: { color: "transparent" },
    particles: {
      number: { value: 70, density: { enable: true, area: 800 } },
      color: { value: ["#2f9e77", "#34d399"] },
      shape: { type: "circle" },
      opacity: { value: 0.5 },
      size: { value: { min: 2, max: 5 } },
      move: {
        enable: true,
        speed: 1.5,
        direction: "none",
        random: true,
        straight: false,
        outModes: { default: "out" },
      }
    },
    interactivity: {
      events: {
        onHover: { enable: true, mode: "repulse" },
        onClick: { enable: true, mode: "push" },
        resize: true
      },
      modes: { repulse: { distance: 100, duration: 0.4 }, push: { quantity: 4 } }
    },
    detectRetina: true
  });
});
