(function () {
  "use strict";

  var DEMO_USERNAME = "demo";
  var DEMO_PASSWORD = "12345";
  var REDIRECT_DELAY = 500; // ms

  var form = document.getElementById("login-form");
  var usernameInput = document.getElementById("username");
  var passwordInput = document.getElementById("password");
  var errorEl = document.getElementById("form-error");
  var submitBtn = document.getElementById("submit-btn");

  function showError(message) {
    errorEl.textContent = message;
    errorEl.hidden = false;
    usernameInput.setAttribute("aria-invalid", "true");
    passwordInput.setAttribute("aria-invalid", "true");
  }

  function clearError() {
    errorEl.textContent = "";
    errorEl.hidden = true;
    usernameInput.removeAttribute("aria-invalid");
    passwordInput.removeAttribute("aria-invalid");
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearError();

    var username = usernameInput.value.trim();
    var password = passwordInput.value;

    if (!username || !password) {
      showError("请输入账号和密码");
      return;
    }

    if (username !== DEMO_USERNAME || password !== DEMO_PASSWORD) {
      showError("账号或密码不正确，请重试");
      passwordInput.value = "";
      passwordInput.focus();
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "登录中…";

    localStorage.setItem(
      "demo_user",
      JSON.stringify({
        username: username,
        loginAt: new Date().toISOString(),
      })
    );

    window.setTimeout(function () {
      window.location.href = "home.html";
    }, REDIRECT_DELAY);
  });

  usernameInput.addEventListener("input", clearError);
  passwordInput.addEventListener("input", clearError);
})();
