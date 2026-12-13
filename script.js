document.addEventListener("DOMContentLoaded", () => {
  const welcomeBtn = document.getElementById("welcomeBtn");
  const welcomeMsg = document.getElementById("welcomeMsg");

  if (welcomeBtn && welcomeMsg) {
    welcomeBtn.addEventListener("click", () => {
      welcomeMsg.textContent = "أهلاً بكم في بن رضا علوان - فرع الحلة. نسعد بخدمتكم.";
    });
  }

  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      formStatus.textContent = "تم استلام رسالتكم بنجاح، شكراً لتواصلكم مع بن رضا علوان.";
      contactForm.reset();
    });
  }
});