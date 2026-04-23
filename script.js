/* SCROLL */
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
  }
  
  /* FORM */
  function handleSubmit(e) {
    e.preventDefault();
    document.getElementById("successMessage").innerText = "Message envoyé 🚀";
  }
  
  /* PARALLAX */
  window.addEventListener("scroll", () => {
    const parallax = document.querySelector(".parallax");
    let scroll = window.scrollY;
    parallax.style.transform = `translateY(${scroll * 0.5}px)`;
  });
  
  /* REVEAL ANIMATION */
  const reveals = document.querySelectorAll(".reveal");
  window.addEventListener("scroll", () => {
    reveals.forEach(el => {
      let top = el.getBoundingClientRect().top;
      if (top < window.innerHeight - 100) {
        el.classList.add("active");
      }
    });
  });
  
  /* PORTFOLIO DYNAMIQUE */
  const projects = [
    { title: "App Flutter", desc: "Application mobile moderne" },
    { title: "Site Web", desc: "Site vitrine SEO optimisé" },
    { title: "Dashboard Data", desc: "Visualisation avec charts" }
  ];
  
  const container = document.getElementById("projects");
  
  projects.forEach(p => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `<h3>${p.title}</h3><p>${p.desc}</p>`;
    container.appendChild(card);
  });
  