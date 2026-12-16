$(function () {
  // highlight current page in navigation
  var page = $("body").data("page");
  $('nav a[data-p="' + page + '"]').addClass("active");

  // theme icon
  function updateThemeIcon() {
    var theme = $("html").attr("data-theme") ||
      (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    $("#theme").text(theme === "dark" ? "\u2600" : "\u263E").attr("aria-label", "Switch theme");
  }
  updateThemeIcon();

  // footer year + bio-data date
  $("#yr").text(new Date().getFullYear());
  $("#today").text(new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" }));

  // remember theme choice
  try { var saved = localStorage.getItem("theme"); if (saved) $("html").attr("data-theme", saved); } catch (e) {}
  $("#theme").on("click", function () {
    var cur = $("html").attr("data-theme") ||
      (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    var next = cur === "dark" ? "light" : "dark";
    $("html").attr("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    updateThemeIcon();
  });

  // home: rotating role text
  if ($("#role").length) {
    var roles = ["Computer Science Student \u00B7 Web Developer", "Front-end Enthusiast", "Lifelong Learner"], i = 0;
    setInterval(function () {
      i = (i + 1) % roles.length;
      $("#role").fadeOut(250, function () { $(this).text(roles[i]).fadeIn(250); });
    }, 3000);
  }

  // resume: animate skill bars
  setTimeout(function () {
    $(".bar span").each(function () { $(this).css("width", $(this).data("w") + "%"); });
  }, 150);

  // contact: form validation
  $("#send").on("click", function () {
    var ok = true;
    $(".err").text(""); $("#ok").hide();
    if ($.trim($("#n").val()).length < 2) { $('[data-e="n"]').text("Please enter your name."); ok = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($("#e").val())) { $('[data-e="e"]').text("Please enter a valid email."); ok = false; }
    if ($.trim($("#m").val()).length < 10) { $('[data-e="m"]').text("Message must be at least 10 characters."); ok = false; }
    if (ok) { $("#ok").slideDown(); $("#n,#e,#m").val(""); }
  });
});
