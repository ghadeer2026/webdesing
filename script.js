const form = document.getElementById("contactForm");
const statusText = document.getElementById("status");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("name").value;
    statusText.textContent = "شكراً " + name + "، تم استلام رسالتك بنجاح!";
    form.reset();
  });
}