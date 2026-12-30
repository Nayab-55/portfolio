const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");
const themeButton = document.getElementById("themeButton");
const topButton = document.getElementById("topButton");
const contactForm = document.getElementById("contactForm");

// Mobile menu
menuButton.addEventListener("click", function () {
    navLinks.classList.toggle("open");
});

// Dark mode, remembered on every page
function setTheme(isDark) {
    document.body.classList.toggle("dark", isDark);
    themeButton.textContent = isDark ? "Light Mode" : "Dark Mode";
}
setTheme(localStorage.getItem("theme") === "dark");

themeButton.addEventListener("click", function () {
    const isDark = !document.body.classList.contains("dark");
    setTheme(isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
});

// Scroll-to-top button
window.addEventListener("scroll", function () {
    topButton.classList.toggle("show", window.scrollY > 300);
});
topButton.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// Contact form (only on contact.html)
if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
        const formStatus = document.getElementById("formStatus");

        if (name === "" || email === "" || message === "") {
            formStatus.textContent = "Please fill in all fields.";
            return;
        }
        formStatus.textContent = "Opening your email app...";
        const subject = encodeURIComponent("Portfolio message from " + name);
        const body = encodeURIComponent(message + "\n\nReply to: " + email);
        window.location.href = "mailto:YOUR-EMAIL?subject=" + subject + "&body=" + body;
    });
}