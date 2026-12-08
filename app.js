/**
 * OutfitOS Landing Page Interactions
 * - Responsive mobile menu toggle
 * - Interactive Hero Outfit Preview switcher
 * - Early-access & privacy modal controls
 */

(function () {
  "use strict";

  const SCENARIOS = {
    casual: {
      weather: "27°C • Sunny",
      top: "Oversized White Linen Shirt",
      topTag: "Worn 6×",
      bottom: "Relaxed Olive Chinos",
      bottomTag: "Breathable",
      shoes: "Classic Tan Leather Loafers",
      shoesTag: "Match 96%",
      note: "Matched for 27°C clear skies and a light college or studio day.",
    },
    rainy: {
      weather: "22°C • Rain",
      top: "Charcoal Knit Polo + Trench",
      topTag: "Water-safe",
      bottom: "Dark Indigo Straight Jeans",
      bottomTag: "Splash-proof",
      shoes: "Matte Black Chelsea Boots",
      shoesTag: "Match 94%",
      note: "Swapped suede sneakers for rain-ready boots and added a light outer layer.",
    },
    evening: {
      weather: "20°C • Breezy",
      top: "Terracotta Mandarin Collar Shirt",
      topTag: "Favorite",
      bottom: "Tailored Cream Trousers",
      bottomTag: "Crisp fit",
      shoes: "Minimal White Court Sneakers",
      shoesTag: "Match 98%",
      note: "Curated for an evening dinner with friends using your highest-rated pieces.",
    },
  };

  // Mobile navigation toggle
  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-nav");

  navToggle.addEventListener("click", function () {
    const isOpen = primaryNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  primaryNav.addEventListener("click", function (event) {
    if (event.target.tagName === "A") {
      primaryNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });

  // Hero Outfit Preview scenario tabs
  const previewTabs = document.querySelectorAll(".preview-tab");
  const previewWeather = document.getElementById("preview-weather");
  const previewTop = document.getElementById("preview-top");
  const previewTopTag = document.getElementById("preview-top-tag");
  const previewBottom = document.getElementById("preview-bottom");
  const previewBottomTag = document.getElementById("preview-bottom-tag");
  const previewShoes = document.getElementById("preview-shoes");
  const previewShoesTag = document.getElementById("preview-shoes-tag");
  const previewNote = document.getElementById("preview-note");

  previewTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      const data = SCENARIOS[tab.dataset.scenario];
      if (!data) return;

      previewTabs.forEach(function (btn) {
        const active = btn === tab;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });

      previewWeather.textContent = data.weather;
      previewTop.textContent = data.top;
      previewTopTag.textContent = data.topTag;
      previewBottom.textContent = data.bottom;
      previewBottomTag.textContent = data.bottomTag;
      previewShoes.textContent = data.shoes;
      previewShoesTag.textContent = data.shoesTag;
      previewNote.textContent = data.note;
    });
  });

  // Early-access modal
  const modal = document.getElementById("waitlist-modal");
  const modalClose = document.getElementById("modal-close");
  const modalTitle = document.getElementById("modal-title");
  const modalSub = document.querySelector(".modal-sub");
  const waitlistForm = document.getElementById("waitlist-form");
  const waitlistEmail = document.getElementById("waitlist-email");
  const waitlistSuccess = document.getElementById("waitlist-success");
  const openWaitlistButtons = document.querySelectorAll(".open-waitlist-btn");
  const openPrivacyBtn = document.querySelector(".open-privacy-btn");

  function openModal(planName) {
    modalTitle.textContent = "Build Your Wardrobe on OutfitOS";
    modalSub.innerHTML =
      'Selected plan: <strong id="modal-plan-name"></strong>. Drop your email below to reserve early access (demo preview—no data is sent).';
    document.getElementById("modal-plan-name").textContent = planName || "Free";
    waitlistForm.hidden = false;
    waitlistSuccess.hidden = true;
    waitlistEmail.value = "";
    modal.hidden = false;
    waitlistEmail.focus();
  }

  function openPrivacyModal(event) {
    event.preventDefault();
    modalTitle.textContent = "OutfitOS Privacy Promise";
    modalSub.textContent =
      "Your wardrobe photos belong strictly to you. OutfitOS never sells clothing data or shares personal closet analytics with third-party advertisers.";
    waitlistForm.hidden = true;
    waitlistSuccess.hidden = true;
    modal.hidden = false;
  }

  function closeModal() {
    modal.hidden = true;
  }

  openWaitlistButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      openModal(btn.dataset.plan);
    });
  });

  if (openPrivacyBtn) {
    openPrivacyBtn.addEventListener("click", openPrivacyModal);
  }

  modalClose.addEventListener("click", closeModal);

  modal.addEventListener("click", function (event) {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });

  waitlistForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const email = waitlistEmail.value.trim();
    if (!email) return;

    waitlistSuccess.textContent = `You're on the preview list (${email})! Thanks for checking out OutfitOS.`;
    waitlistSuccess.hidden = false;
    waitlistForm.reset();
  });
})();
