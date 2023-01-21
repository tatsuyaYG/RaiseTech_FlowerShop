$(function(){
    const swiper = new Swiper('.swiper', {
        loop: true,
        slidesPerView: "1.5",
        speed: 15000,
        autoplay: {
            delay: 0,
            disableOnInteraction: false,
        },
        breakpoints: {
            690: {
                slidesPerView: "2.5",
            },
            1400: {
                slidesPerView: "3",
            }
        },
    });
});
