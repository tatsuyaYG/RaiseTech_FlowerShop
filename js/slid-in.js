$(function(){
    'use strict';
    $('.p-about__card').on("inview",function(){
        $(".p-about__card").addClass("is-inview");
        $(".p-about__photo").addClass("is-inview");
        $(".p-about__title").addClass("is-inview");
    });
    $('.p-skill').on("inview",function(){
        $(".p-skill__title").addClass("is-inview");
    });
});
