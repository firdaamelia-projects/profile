// Toggle Hamburger Menu
const hamburger = document.querySelector(".hamburger");
const menu = document.querySelector(".menu");
hamburger?.addEventListener("click", () => menu.classList.toggle("active"));

// Dropdown Toggle
document.querySelectorAll(".dropdown").forEach(dropdown => {
    dropdown.querySelector(".dropdown-toggle").addEventListener("click", (e) => {
        e.stopPropagation();
        dropdown.classList.toggle("active");
    });
});

// Accordion Fakultas
document.querySelectorAll(".fakultas-header").forEach(header => {
    header.addEventListener("click", () => {
        const content = header.nextElementSibling;
        content.style.maxHeight = content.style.maxHeight ? null : content.scrollHeight + "px";
    });
});

// Animasi Flow Step (PMB)
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add("show");
    });
}, { threshold: 0.5 });

document.querySelectorAll(".flow-step").forEach(el => observer.observe(el));