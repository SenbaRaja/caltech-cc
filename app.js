// 🌟 Caltech Computers JS
document.addEventListener("DOMContentLoaded", () => {
  // Auto year in footer
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Booking form success message
  const bookingForm = document.getElementById("bookingForm");
  if (bookingForm) {
    bookingForm.addEventListener("submit", e => {
      e.preventDefault();
      alert("✅ Booking submitted successfully! We'll contact you soon.");
      bookingForm.reset();
    });
  }

  // Contact form success
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", e => {
      e.preventDefault();
      document.getElementById("msg").textContent =
        "✅ Message sent successfully! (உங்கள் செய்தி அனுப்பப்பட்டது)";
      contactForm.reset();
    });
  }

  // Service estimator (for services.html)
  const select = document.getElementById("estProblem");
  if (select) {
    select.addEventListener("change", function () {
      const time = {
        battery: 2,
        screen: 3,
        keyboard: 2,
        motherboard: 7,
        "data-recovery": 5,
        software: 1,
        other: 3,
      }[this.value] || 3;
      document.getElementById("estResult").innerText =
        "Estimated: " + time + " day(s)";
    });
  }

  // Simple animation fade on scroll
  const fadeEls = document.querySelectorAll(".card, .hero, .about, .cta");
  const reveal = () => {
    fadeEls.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 50) el.classList.add("fade");
    });
  };
  window.addEventListener("scroll", reveal);
  reveal();
});
