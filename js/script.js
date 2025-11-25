const usernameData = "dann33";
const passwordData = "local1214";
const authMessage = document.getElementById("auth-message");

document
  .getElementById("togglePassword")
  .addEventListener("click", function () {
    const passwordInput = document.getElementById("password");
    const type =
      passwordInput.getAttribute("type") === "password" ? "text" : "password";
    passwordInput.setAttribute("type", type);
    this.textContent = type === "password" ? "Mostrar" : "Ocultar";
  });

document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (username == usernameData && password == passwordData) {
    authMessage.textContent = "Autenticación exitosa!";
    window.location.href = "dashboard.html";
  } else {
    authMessage.textContent = `Credenciales incorrectas... \n Intenta de nuevo.`;
    authMessage.style.color = "red";
    resetForm();
  }
});

function resetForm() {
  document.getElementById("username").value = "";
  document.getElementById("password").value = "";
}
