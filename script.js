const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

// Membuka dan menutup menu navigasi mobile
menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

// Menutup menu setelah salah satu navigasi diklik
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

// Menampilkan tahun secara otomatis pada footer
document.getElementById("year").textContent = new Date().getFullYear();

// Animasi muncul pada card sertifikasi saat di-scroll
document.addEventListener("DOMContentLoaded", () => {

    const certificationCards = document.querySelectorAll(
        ".certification-card"
    );

    // Jika browser tidak mendukung IntersectionObserver
    if (!("IntersectionObserver" in window)) {
        certificationCards.forEach(card => {
            card.classList.add("show");
        });
        return;
    }

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                // Hentikan pengamatan setelah animasi muncul
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    certificationCards.forEach((card, index) => {

        // Efek muncul secara berurutan
        card.style.transitionDelay = `${index * 0.15}s`;

        observer.observe(card);

    });

});