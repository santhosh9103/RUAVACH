const ctaContent = {
  ac: {
    title: "Before You Call Us – AC Check-Up",
    intro: "Try these quick checks before booking an AC service.",
    list: [
      "✔ Check power supply and remote batteries",
      "✔ Ensure mode is set to COOL",
      "✔ Clean air filters",
      "✔ Check if outdoor unit is running",
      "✔ Note any error codes or water leakage"
    ],
    footer: "If the issue continues, our AC technician will assist you."
  },

  fridge: {
    title: "Before You Call Us – Refrigerator Check-Up",
    intro: "Simple checks before requesting refrigerator service.",
    list: [
      "✔ Check power and stabilizer",
      "✔ Ensure temperature settings are correct",
      "✔ Do not overload the fridge",
      "✔ Clean condenser coils",
      "✔ Note unusual sounds or no cooling"
    ],
    footer: "If the issue continues, our technician will inspect the unit."
  },

  heater: {
    title: "Before You Call Us – Water Heater Check-Up",
    intro: "Safety checks before booking water heater service.",
    list: [
      "✔ Check power supply and indicator light",
      "✔ Ensure water flow is normal",
      "✔ Do not dry run the heater",
      "✔ Check for water leakage",
      "✔ Switch off if burning smell appears"
    ],
    footer: "If the issue continues, our technician will guide you."
  },

  inverter: {
    title: "Before You Call Us – Inverter Check-Up",
    intro: "Quick checks before requesting inverter support.",
    list: [
      "✔ Check battery water level",
      "✔ Ensure proper ventilation",
      "✔ Check backup mode",
      "✔ Verify loose connections",
      "✔ Note alarm sounds or error lights"
    ],
    footer: "If the issue continues, our technician will assist."
  },

  light: {
    title: "Before You Call Us – Light Appliances Check-Up",
    intro: "Quick checks for small household appliances.",
    list: [
      "✔ Check plug and socket",
      "✔ Ensure switches are working",
      "✔ Clean dust buildup",
      "✔ Try a different power outlet",
      "✔ Note burning smell or noise"
    ],
    footer: "If the issue continues, our technician will help."
  }
};
const ctaTitle = document.getElementById("ctaTitle");
const ctaIntro = document.getElementById("ctaIntro");
const ctaList = document.getElementById("ctaList");
const ctaFooter = document.getElementById("ctaFooter");

function updateCTA(key) {
  const data = ctaContent[key];
  if (!data) return;

  ctaTitle.textContent = data.title;
  ctaIntro.textContent = data.intro;
  ctaFooter.textContent = data.footer;

  ctaList.innerHTML = "";
  data.list.forEach(text => {
    const li = document.createElement("li");
    li.textContent = text;
    ctaList.appendChild(li);
  });
}
/* ================= SERVICES INTERACTION ================= */
const serviceCards = document.querySelectorAll(".service-card");
const serviceDetails = document.querySelectorAll(".service-detail");
const servicesSection = document.getElementById("servicesContent");

serviceCards.forEach(card => {
  card.addEventListener("click", () => {
    // remove active states
    serviceCards.forEach(c => c.classList.remove("active"));
    serviceDetails.forEach(d => d.classList.remove("active"));

    // activate clicked card
    card.classList.add("active");

    // get target service
    const targetId = card.dataset.service;
    const target = document.getElementById(targetId);

    if (target) {
      target.classList.add("active");
    }

    // update CTA
    updateCTA(targetId);

    // ✅ AUTO SCROLL (mobile UX fix)
    if (window.innerWidth <= 768 && servicesSection) {
      const yOffset = -80; // header height
      const y =
        servicesSection.getBoundingClientRect().top +
        window.pageYOffset +
        yOffset;

      window.scrollTo({
        top: y,
        behavior: "smooth"
      });
    }
  });
});

/* ================= PROJECT FILTER ================= */
const filterButtons = document.querySelectorAll(".project-filters button");
const projectCards = document.querySelectorAll(".project-card");

if (filterButtons.length > 0 && projectCards.length > 0) {
  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      filterButtons.forEach(b => b.classList.remove("active"));
      button.classList.add("active");

      const filter = button.dataset.filter;

      projectCards.forEach(card => {
        card.style.display =
          filter === "all" || card.classList.contains(filter)
            ? "block"
            : "none";
      });
    });
  });
}


/* ================= LIGHTBOX ================= */
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const closeBtn = document.querySelector(".lightbox .close");

if (lightbox && lightboxImg && closeBtn) {

  document.querySelectorAll(".project-card img").forEach(img => {
    img.addEventListener("click", (e) => {
      e.stopPropagation();
      lightbox.style.display = "flex";
      lightboxImg.src = img.src;
    });
  });

  closeBtn.addEventListener("click", () => {
    lightbox.style.display = "none";
  });

  lightbox.addEventListener("click", (e) => {
    if (e.target !== lightboxImg) {
      lightbox.style.display = "none";
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      lightbox.style.display = "none";
    }
  });
}

/* ================= MOBILE MENU ================= */
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector("nav ul");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("show");
    });
  }
});