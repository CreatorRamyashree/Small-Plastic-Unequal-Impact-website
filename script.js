// Contact page: show a thank-you message instead of reloading the page
document.addEventListener("DOMContentLoaded", function () {
    var form = document.getElementById("contactForm");
    var message = document.getElementById("formMessage");
    if (!form || !message) return;

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        var name = document.getElementById("Name").value.trim();
        message.textContent = "Thank you" + (name ? ", " + name : "") + "! Your review has been submitted.";
        message.hidden = false;
        form.reset();
    });
});
