(function () {
  "use strict";
  var form = document.getElementById("qtContactForm");
  var status = document.getElementById("qtContactStatus");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = (document.getElementById("cfName").value || "").trim();
    var topic = (document.getElementById("cfTopic").value || "General Inquiry").trim();
    var toolUrl = (document.getElementById("cfPage").value || "").trim();
    var message = (document.getElementById("cfMessage").value || "").trim();

    if (!message) {
      if (status) status.textContent = "Please enter a brief description before opening your email client.";
      return;
    }

    var subject = "[QuickToolls] " + topic + (name ? " — " + name : "");
    var bodyLines = [
      name ? "From: " + name : "",
      "Topic: " + topic,
      toolUrl ? "Tool / Page URL: " + toolUrl : "",
      "",
      message
    ].filter(Boolean).join("\n");

    var email = (window.QT_CONFIG && window.QT_CONFIG.CONTACT_EMAIL) || "support@quicktoolls.com";
    var mailto = "mailto:" + encodeURIComponent(email) +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(bodyLines);

    if (status) {
      status.textContent = "Opening your default email app addressed to " + email + ". Nothing was sent to a server.";
    }
    window.location.href = mailto;
  });
})();
