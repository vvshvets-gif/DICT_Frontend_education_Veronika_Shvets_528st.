console.log("Сайт кафедри завантажено успішно!");

const menuToggles = document.querySelectorAll(".menu-toggle");

menuToggles.forEach((toggle) => {
    const menu = toggle.closest("nav").querySelector("ul");

    toggle.addEventListener("click", () => {
        const isOpen = menu.classList.toggle("show");

        toggle.setAttribute("aria-expanded", String(isOpen));
    });
});
