(function () {
  var TO = "hello@doublethankyou.com";

  // Free check forms: send the visitor to the live check with their site filled in.
  // Only the website goes in the URL. The email is asked for on the check's own page.
  var CHECK = "https://check.doublethankyou.com/";
  document.querySelectorAll("form[data-check]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var site = form.querySelector("[name=site]").value.trim();
      var note = form.parentNode.querySelector(".form-note");
      if (!site) { if (note) note.textContent = "Add your website to check it."; return; }
      window.location.href = CHECK + "?site=" + encodeURIComponent(site.slice(0, 2048));
    });
  });

  // Early access form
  var ea = document.getElementById("early-access-form");
  if (ea) {
    // A report's "walk through" button links here with ?want=walkthrough&site=<domain>.
    var qs = new URLSearchParams(location.search), want = document.getElementById("ea-want");
    if (want && qs.get("want") && want.querySelector('option[value="' + qs.get("want").replace(/[^a-z]/g, "") + '"]')) want.value = qs.get("want");
    if (qs.get("site") && ea.Website && !ea.Website.value) ea.Website.value = qs.get("site").slice(0, 200);
    ea.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = new FormData(ea), lines = [];
      f.forEach(function (v, k) { if (String(v).trim()) lines.push(k + ": " + v); });
      var note = document.getElementById("ea-note");
      if (!f.get("Name") || !f.get("Email")) { note.textContent = "Add your name and email so we can reach you."; return; }
      window.location.href = "mailto:" + TO + "?subject=" + encodeURIComponent("Early access: " + (f.get("Business") || f.get("Name"))) + "&body=" + encodeURIComponent(lines.join("\n"));
      note.textContent = "Your email app should open with your details ready to send.";
    });
  }

  // Copy buttons
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = document.getElementById(btn.getAttribute("data-copy")).textContent;
      var label = btn.textContent;
      function done() { btn.textContent = "Copied"; setTimeout(function () { btn.textContent = label; }, 1800); }
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, done); else done();
    });
  });
})();
