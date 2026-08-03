(() => {
  "use strict";

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".nav-links");

  const closeMenu = () => {
    navigation?.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  };

  menuButton?.addEventListener("click", () => {
    const isOpen = navigation?.classList.toggle("open") ?? false;
    menuButton.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("menu-open", isOpen);
  });

  navigation?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealElements = document.querySelectorAll(".reveal");

  revealElements.forEach((element) => {
    element.style.setProperty("--delay", `${Number(element.dataset.delay || 0)}ms`);
  });

  if (!reducedMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });

    revealElements.forEach((element) => observer.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add("visible"));
  }

  const contactForm = document.querySelector("#contactForm");
  if (!contactForm) return;

  const formMessage = contactForm.querySelector(".form-message");
  const setMessage = (text, type = "") => {
    if (!formMessage) return;
    formMessage.textContent = text;
    formMessage.className = "form-message";
    if (type) formMessage.classList.add(type);
  };

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const name = document.querySelector("#name")?.value.trim() || "Customer";
    const customerEmail = document.querySelector("#email")?.value.trim() || "Not provided";
    const service = document.querySelector("#service")?.value || "PC advice";
    const details = document.querySelector("#message")?.value.trim() || "";

    const subject = `PC enquiry: ${service}`;
    const body = [
      "Hi Harrison,",
      "",
      `My name is ${name}.`,
      `My email address is ${customerEmail}.`,
      `I need help with: ${service}.`,
      "",
      details,
      "",
      "Thanks,",
      name
    ].join("\n");

    const gmailUrl = new URL("https://mail.google.com/mail/");
    gmailUrl.searchParams.set("view", "cm");
    gmailUrl.searchParams.set("fs", "1");
    gmailUrl.searchParams.set("to", "harrisondevall@gmail.com");
    gmailUrl.searchParams.set("su", subject);
    gmailUrl.searchParams.set("body", body);

    const newWindow = window.open(gmailUrl.toString(), "_blank", "noopener,noreferrer");
    if (!newWindow) {
      setMessage("Gmail was blocked by your browser. Allow pop-ups for this page and try again.", "error");
      return;
    }

    setMessage("Gmail has opened with the message filled in. Review it there and press Send.", "success");
  });
})();
