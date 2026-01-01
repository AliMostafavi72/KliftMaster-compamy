// ======================= AOS Animation =======================
AOS.init({
    duration: 800,
    easing: 'slide'
});

(function ($) {
    "use strict";

    // ======================= Stellar Parallax =======================
    $(window).stellar({
        responsive: true,
        parallaxBackgrounds: true,
        parallaxElements: true,
        horizontalScrolling: false,
        hideDistantElements: false,
        scrollProperty: 'scroll'
    });

    // ======================= Full Height Sections =======================
    const fullHeight = function () {
        $('.js-fullheight').css('height', $(window).height());
        $(window).resize(function () {
            $('.js-fullheight').css('height', $(window).height());
        });
    };
    fullHeight();

    // ======================= Loader =======================
    const loader = function () {
        setTimeout(function () {
            if ($('#ftco-loader').length > 0) {
                $('#ftco-loader').removeClass('show');
            }
        }, 1);
    };
    loader();

    // ======================= Scrollax =======================
    $.Scrollax();

    // ======================= Carousel =======================
    const carousel = function () {
        // Home slider
        $('.home-slider').owlCarousel({
            loop: true,
            autoplay: true,
            margin: 0,
            animateOut: 'fadeOut',
            animateIn: 'fadeIn',
            nav: false,
            rtl: true,
            autoplayHoverPause: false,
            items: 1
        });

        // Testimony carousel
        $('.carousel-testimony').owlCarousel({
            center: true,
            loop: false,
            items: 1,
            margin: 30,
            stagePadding: 0,
            nav: true,
            rtl: true,
            navText: ['<span class="ion-ios-arrow-back">', '<span class="ion-ios-arrow-forward">'],
            responsive: {
                0: { items: 1 },
                600: { items: 3 },
                1000: { items: 3 }
            }
        });

        // Single slider
        $('.single-slider').owlCarousel({
            animateOut: 'fadeOut',
            animateIn: 'fadeIn',
            autoplay: true,
            loop: true,
            items: 1,
            margin: 0,
            stagePadding: 0,
            nav: true,
            dots: true,
            rtl: true,
            navText: ['<span class="ion-ios-arrow-back">', '<span class="ion-ios-arrow-forward">'],
            responsive: {
                0: { items: 1 },
                600: { items: 1 },
                1000: { items: 1 }
            }
        });
    };
    carousel();

    // ======================= Navbar Dropdown Hover =======================
    $('nav .dropdown').hover(
        function () {
            var $this = $(this);
            $this.addClass('show');
            $this.find('> a').attr('aria-expanded', true);
            $this.find('.dropdown-menu').addClass('show');
        },
        function () {
            var $this = $(this);
            $this.removeClass('show');
            $this.find('> a').attr('aria-expanded', false);
            $this.find('.dropdown-menu').removeClass('show');
        }
    );

    $('#dropdown04').on('show.bs.dropdown', function () {
        console.log('show');
    });

    // ======================= Scroll Effects =======================
    const scrollWindow = function () {
        $(window).scroll(function () {
            var st = $(this).scrollTop(),
                navbar = $('.ftco_navbar'),
                sd = $('.js-scroll-wrap');

            if (st > 150) {
                navbar.addClass('scrolled');
            } else {
                navbar.removeClass('scrolled sleep');
            }

            if (st > 350) {
                navbar.addClass('awake');
                if (sd.length > 0) sd.addClass('sleep');
            } else {
                navbar.removeClass('awake').addClass('sleep');
                if (sd.length > 0) sd.removeClass('sleep');
            }
        });
    };
    scrollWindow();

    // ======================= Counter Animation =======================
    const counter = function () {
        $('#section-counter').waypoint(function (direction) {
            if (direction === 'down' && !$(this.element).hasClass('ftco-animated')) {
                var comma_separator = $.animateNumber.numberStepFactories.separator(',');
                $('.number').each(function () {
                    var $this = $(this),
                        num = $this.data('number');
                    $this.animateNumber({ number: num, numberStep: comma_separator }, 7000);
                });
            }
        }, { offset: '95%' });
    };
    counter();

    // ======================= Content Waypoint Animation =======================
    const contentWayPoint = function () {
        let i = 0;
        $('.ftco-animate').waypoint(function (direction) {
            if (direction === 'down' && !$(this.element).hasClass('ftco-animated')) {
                i++;
                $(this.element).addClass('item-animate');
                setTimeout(function () {
                    $('body .ftco-animate.item-animate').each(function (k) {
                        const el = $(this);
                        setTimeout(function () {
                            const effect = el.data('animate-effect');
                            switch (effect) {
                                case 'fadeIn': el.addClass('fadeIn ftco-animated'); break;
                                case 'fadeInLeft': el.addClass('fadeInLeft ftco-animated'); break;
                                case 'fadeInRight': el.addClass('fadeInRight ftco-animated'); break;
                                default: el.addClass('fadeInUp ftco-animated'); break;
                            }
                            el.removeClass('item-animate');
                        }, k * 50, 'easeInOutExpo');
                    });
                }, 100);
            }
        }, { offset: '95%' });
    };
    contentWayPoint();

    // ======================= One Page Navigation =======================
    const OnePageNav = function () {
        $(".smoothscroll[href^='#'], #ftco-nav ul li a[href^='#']").on('click', function (e) {
            e.preventDefault();
            const hash = this.hash,
                navToggler = $('.navbar-toggler');

            $('html, body').animate({ scrollTop: $(hash).offset().top }, 700, 'easeInOutExpo', function () {
                window.location.hash = hash;
            });

            if (navToggler.is(':visible')) navToggler.click();
        });

        $('body').on('activate.bs.scrollspy', function () {
            console.log('nice');
        });
    };
    OnePageNav();

    // ======================= Magnific Popup =======================
    $('.image-popup').magnificPopup({
        type: 'image',
        closeOnContentClick: true,
        closeBtnInside: false,
        fixedContentPos: true,
        mainClass: 'mfp-no-margins mfp-with-zoom',
        gallery: { enabled: true, navigateByImgClick: true, preload: [0,1] },
        image: { verticalFit: true },
        zoom: { enabled: true, duration: 300 }
    });

    $('.popup-youtube, .popup-vimeo, .popup-gmaps').magnificPopup({
        disableOn: 700,
        type: 'iframe',
        mainClass: 'mfp-fade',
        removalDelay: 160,
        preloader: false,
        fixedContentPos: false
    });

    // ======================= Datepicker =======================
    $('.checkin_date, .checkout_date').datepicker({
        format: 'm/d/yyyy',
        autoclose: true
    });

})(jQuery);
