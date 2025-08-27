// JavaScript for the Landing Page

// Smooth scroll to sections when buttons are clicked
document.addEventListener("DOMContentLoaded", () => {
  const getStartedButton = document.querySelector(".hero button");
  const signUpButton = document.querySelector(".cta button");

  getStartedButton.addEventListener("click", () => {
    document.querySelector(".features").scrollIntoView({ behavior: "smooth" });
  });

  signUpButton.addEventListener("click", () => {
    alert("Thank you for your interest! Sign-up functionality is coming soon.");
  });
});

// Feature animations on scroll
const featureElements = document.querySelectorAll(".feature");

const handleScroll = () => {
  featureElements.forEach((feature) => {
    const rect = feature.getBoundingClientRect();
    if (rect.top >= 0 && rect.bottom <= window.innerHeight) {
      feature.classList.add("visible");
    } else {
      feature.classList.remove("visible");
    }
  });
};

window.addEventListener("scroll", handleScroll);

// Example feature visibility styling (can be paired with CSS):
// .feature {
//     opacity: 0;
//     transform: translateY(20px);
//     transition: all 0.4s ease-in-out;
// }
// .feature.visible {
//     opacity: 1;
//     transform: translateY(0);
// }
