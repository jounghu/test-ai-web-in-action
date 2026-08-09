(function () {
  "use strict";

  var SESSION_KEY = "demo_user";

  function readSession() {
    try {
      var raw = localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (err) {
      return null;
    }
  }

  var session = readSession();

  if (!session || !session.username) {
    window.location.replace("index.html");
    return;
  }

  document.getElementById("display-name").textContent = session.username;
  document.getElementById("status-username").textContent = session.username;

  var timeEl = document.getElementById("status-time");
  if (session.loginAt) {
    var date = new Date(session.loginAt);
    timeEl.textContent = date.toLocaleString("zh-CN", { hour12: false });
  }

  document.getElementById("logout-btn").addEventListener("click", function () {
    localStorage.removeItem(SESSION_KEY);
    window.location.replace("index.html");
  });
})();
