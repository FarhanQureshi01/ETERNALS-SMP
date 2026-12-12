
/* MOBILE MENU */

function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("show");
}

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("navLinks").classList.remove("show");
    });
});





/* VIDEO POPUP PLAYER */

const videoModal = document.getElementById("videoModal");
const mainVideo = document.getElementById("mainVideo");

function openVideo(videoPath) {

    mainVideo.src = videoPath;

    videoModal.classList.add("active");

    mainVideo.play();
}

function closeVideo() {

    mainVideo.pause();

    mainVideo.removeAttribute("src");
    mainVideo.load();

    videoModal.classList.remove("active");
}

// Close popup when clicking outside video
videoModal.addEventListener("click", (e) => {

    if (e.target === videoModal) {
        closeVideo();
    }

});

// Close with Escape key
document.addEventListener("keydown", (e) => {

    if (e.key === "Escape") {
        closeVideo();
    }

});



/* CURSOR MOVEMENT EFFECT */

const hero = document.querySelector(".hero");
const slideshow = document.getElementById("slideshow");

hero.addEventListener("mousemove", (e) => {

    if (window.innerWidth < 750) return;

    const rect = hero.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    const moveX = x * 18;
    const moveY = y * 18;

    slideshow.style.transform =
        `translate(${moveX}px, ${moveY}px) scale(1.03)`;
});

hero.addEventListener("mouseleave", () => {
    slideshow.style.transform = "translate(0, 0) scale(1)";
});


/* COPY SERVER IP */

function copyIP() {

    const ip = document.getElementById("serverIP").innerText;
    const message = document.getElementById("copyMessage");

    navigator.clipboard.writeText(ip)
        .then(() => {
            message.innerText = "✓ Server IP copied successfully!";
        })
        .catch(() => {
            message.innerText = "Please copy manually: " + ip;
        });
}
