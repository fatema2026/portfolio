
// Welcome animation
document.addEventListener("DOMContentLoaded", function () {

    const heroContent = document.querySelector(".hero-content");

    heroContent.style.opacity = "0";
    heroContent.style.transform = "translateY(30px)";
    heroContent.style.transition = "all 1s ease";

    setTimeout(function () {
        heroContent.style.opacity = "1";
        heroContent.style.transform = "translateY(0)";
    }, 200);

});

// Scroll reveal animation
const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.15
});

sections.forEach(function (section) {
    observer.observe(section);
});

// Current year in footer
const footer = document.querySelector("footer");

if (footer) {
    footer.innerHTML = `
        <p>© ${new Date().getFullYear()} Fatema Juhora Lepi. All Rights Reserved.</p>
    `;
}
