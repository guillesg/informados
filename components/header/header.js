document.addEventListener("componentsLoaded", () => {

    const header = document.querySelector(".header");
    const burger = document.querySelector(".header__burger");
    const sidebar = document.querySelector(".sidebar");
    const overlay = document.querySelector(".header__overlay");
    const close = document.querySelector(".sidebar__close");

    const desktopLinks = document.querySelectorAll(".header__link");
    const sidebarLinks = document.querySelectorAll(".sidebar__link");

    if (!header || !burger || !sidebar || !overlay || !close) return;

    /* ===================================== */
    /* HEADER STICKY */
    /* ===================================== */

    function handleScroll() {

        header.classList.toggle("scrolled", window.scrollY > 30);

    }

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    /* ===================================== */
    /* SIDEBAR */
    /* ===================================== */

    function openSidebar() {

        sidebar.classList.add("active");
        overlay.classList.add("active");
        burger.classList.add("active");

        document.body.style.overflow = "hidden";

    }

    function closeSidebar() {

        sidebar.classList.remove("active");
        overlay.classList.remove("active");
        burger.classList.remove("active");

        document.body.style.overflow = "";

    }

    burger.addEventListener("click", () => {

        if (sidebar.classList.contains("active")) {

            closeSidebar();

        } else {

            openSidebar();

        }

    });

    close.addEventListener("click", closeSidebar);

    overlay.addEventListener("click", closeSidebar);

    document.addEventListener("keydown", (e) => {

        if (e.key === "Escape") {

            closeSidebar();

        }

    });

    /* ===================================== */
    /* SCROLL SUAVE */
    /* ===================================== */

    function smoothScroll(event) {

        const href = event.currentTarget.getAttribute("href");

        if (!href.startsWith("#")) return;

        const target = document.querySelector(href);

        if (!target) return;

        event.preventDefault();

        target.scrollIntoView({

            behavior: "smooth",
            block: "start"

        });

    }

    desktopLinks.forEach(link => {

        link.addEventListener("click", smoothScroll);

    });

    sidebarLinks.forEach(link => {

        link.addEventListener("click", (event) => {

            smoothScroll(event);

            closeSidebar();

        });

    });

});