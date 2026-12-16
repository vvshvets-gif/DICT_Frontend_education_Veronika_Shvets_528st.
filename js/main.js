console.log("Сайт кафедри завантажено успішно!");

$(".menu-toggle").on("click", function () {
    const $toggle = $(this);
    const $menu = $toggle.closest("nav").find("ul");

    $menu.toggleClass("show");
    $toggle.attr("aria-expanded", String($menu.hasClass("show")));
});

$(".lang-wrapper a").on("click", function (event) {
    event.preventDefault();

    $(this).closest(".lang-wrapper").find("a").removeClass("is-active");
    $(this).addClass("is-active");
});

const $slickElement = $("#news .news-cards");

$slickElement.not(".slick-initialized").slick({
    slidesToShow: 4,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: "0",
    cssEase: "ease-in-out",
    prevArrow: "<button type='button' class='slick prev pull-left' aria-label='Previous arrow'><i class='fa fa-angle-left'></i></button>",
    nextArrow: "<button type='button' class='slick next pull-right' aria-label='Next arrow'><i class='fa fa-angle-right'></i></button>",
    responsive: [
        {
            breakpoint: 1200,
            settings: { slidesToShow: 4 }
        },
        {
            breakpoint: 992,
            settings: { slidesToShow: 2 }
        },
        {
            breakpoint: 576,
            settings: { slidesToShow: 1 }
        }
    ]
});
