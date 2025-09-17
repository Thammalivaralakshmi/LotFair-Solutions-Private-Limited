var typed = new Typed(".typing", {
    strings: ["", "Analyze...", "Optimize..."],
    typeSpeed: 80,
    backSpeed: 40,
    loop: true
});
const scrollTopBtn = document.getElementById("scrollTopBtn");

    // Show button when scrolling down
    window.addEventListener("scroll", function () {
        if (window.scrollY > 300) { // Show when scrolled 200px down
            scrollTopBtn.classList.add("show");
        } else {
            scrollTopBtn.classList.remove("show");
        }
    });

    // Scroll to the top when clicked
    scrollTopBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

document.querySelector('.hamburger').addEventListener('click', function() {
        document.querySelector('.nav-list').classList.toggle('active');
    });