import React from "react";
import ReactDOM from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import { Provider } from "react-redux";
import store from "../store/index.js";
import App from "./App.jsx";
import { initGA } from "./utils/analytics";

initGA();

import "./index.css";
import "yet-another-react-lightbox/styles.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <Provider store={store}>
      <HelmetProvider>
        <App />
      </HelmetProvider>
    </Provider>
  </React.StrictMode>
);

/* ═══════════════════════════════════════════════════════════════
   SCROLL REVEAL — IntersectionObserver Setup
   Automatically trigger animations for elements with reveal classes
═══════════════════════════════════════════════════════════════ */

document.addEventListener("DOMContentLoaded", () => {
  // Setup scroll reveal observer
  const observerOptions = {
    threshold: 0.12,
    rootMargin: "0px 0px -48px 0px"
  };

  const scrollRevealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        scrollRevealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all reveal elements
  document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale").forEach((el) => {
    scrollRevealObserver.observe(el);
  });

  // Splash screen fade out after app mounts
  setTimeout(() => {
    const splash = document.getElementById("splash");
    const rootEl = document.getElementById("root");
    if (splash) {
      splash.classList.add("out");
      setTimeout(() => {
        splash.style.display = "none";
      }, 700);
    }
    if (rootEl) {
      rootEl.classList.add("visible");
    }
  }, 1800);

  // Navbar scroll handler
  const navbar = document.querySelector(".navbar, header nav, .header-nav");
  if (navbar) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    });
  }
});
