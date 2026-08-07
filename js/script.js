"use strict";

window.addEventListener("load", load);

function load() {
    /* Перевірка мобільного браузера */
    const isMobile = {
        Android: function () {
            return navigator.userAgent.match(/Android/i);
        },
        BlackBerry: function () {
            return navigator.userAgent.match(/BlackBerry/i);
        },
        iOS: function () {
            return navigator.userAgent.match(/iPhone|iPad|iPod/i);
        },
        Opera: function () {
            return navigator.userAgent.match(/Opera Mini/i);
        },
        Windows: function () {
            return navigator.userAgent.match(/IEMobile/i);
        },
        any: function () {
            return isMobile.Android() || isMobile.BlackBerry() || isMobile.iOS() || isMobile.Opera() || isMobile.Windows();
        },
    };
    const goTop = document.querySelector(".gotop");

    /* Додавання класу touch для HTML, якщо браузер мобільний */
    function addTouchAttr() {
        // Додавання data-fls-touch для HTML, якщо браузер мобільний
        if (isMobile.any()) document.documentElement.setAttribute("data-touch", "");
    }
    addTouchAttr();

    document.addEventListener("click", documentActions);
    window.addEventListener("scroll", windowScroll);

    function documentActions(e) {
        const targetElement = e.target;
        if (isMobile.any()) {
            if (targetElement.closest(".menu__item-shevron")) {
                document.documentElement.toggleAttribute("data-sub-menu-open");
            } else {
                document.documentElement.removeAttribute("data-sub-menu-open");
            }
        }

        if (targetElement.closest(".gotop")) {
            window.scrollTo({ top: 0, behavior: "auto" });
        }

        if (targetElement.closest(".header__burger")) {
            const mobilebar = document.querySelector(".mobilebar");
            mobilebar.style.left = "0";
        }

        if (targetElement.closest(".mobilebar__close")) {
            const mobilebar = document.querySelector(".mobilebar");
            mobilebar.style.left = "-100%";
        }

        if (targetElement.closest(".mobilebar__menu-link")) {
            const menuLink = targetElement.closest(".mobilebar__menu-link");

            if (!menuLink.classList.contains("with-menu")) {
                const mobilebar = document.querySelector(".mobilebar");
                mobilebar.style.left = "-100%";
            }
        }

        if (targetElement.closest(".mobilebar__menu-link.with-menu, .mobilebar__menu-shevron")) {
            const underMenu = targetElement.closest(".item-shevron").querySelector(".under-menu");
            underMenu.classList.toggle("open");
        }
    }

    function windowScroll(e) {
        if (scrollY > 900) {
            goTop.style.visibility = "visible";
            goTop.style.opacity = "1";
        } else {
            goTop.style.visibility = "hidden";
            goTop.style.opacity = "0";
        }
    
    }

    document.querySelectorAll(".faq__item").forEach(function (item) {
        var btn = item.querySelector(".faq__btn");
        var body = item.querySelector(".faq__body");
        if (!btn || !body) return;
        btn.addEventListener("click", function () {
            var isOpen = item.classList.contains("is-open");
            
            document.querySelectorAll(".faq__item.is-open").forEach(function (other) {
                other.classList.remove("is-open");
                other.querySelector(".faq__body").style.maxHeight = null;
            });
            if (!isOpen) {
                item.classList.add("is-open");
                body.style.maxHeight = body.scrollHeight + "px";
            }
        });
    });

    document.querySelectorAll(".shot img").forEach(function (img) {
        var box = img.closest(".shot");
        if (!box) return;

        function ready() {
            box.classList.add("is-ready");
        }
        function missing() {
            box.classList.remove("is-ready");
            box.removeAttribute("data-fancybox");
            box.removeAttribute("href");
            img.remove();
        }

        if (img.complete) {
            if (img.naturalWidth > 0) {
                ready();
            } else {
                missing();
            }
        }
        img.addEventListener("load", ready);
        img.addEventListener("error", missing);
    });
    if (window.Fancybox) {
        Fancybox.bind("[data-fancybox]", { Toolbar: { display: { right: ["close"] } } });
    }

    //SWIPERS
    const sheroSwiper = new Swiper(".hero__swiper", {
        loop: true,
        speed: 600,
        grabCursor: true,
        parallax: true,
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
        pagination: {
            el: ".swiper-pagination",
            type: "bullets",
            clickable: true,
        },
    });

    const shopwindowSwiper = new Swiper(".shopwindow__swiper", {
        loop: true,
        speed: 600,
        grabCursor: true,
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
    });
}
