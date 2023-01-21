//skillが表示されたらクラス名を追加。グラフが伸びる
$(function(){
    'use strict';
    $('.c-graph-area').on("inview",function(){
        $(".c-graph").addClass("is-inview");
    });
});

//数字のカウントアップ
$(function(){
    'use strict';
    var countElm = $('.count-up');


    $('.c-graph-area').on("inview", function(){
        countElm.each(function(){
            var self = $(this),
            countMax = self.attr('data-num'),
            thisCount = self.text(),
            countSpeed = self.attr('count-speed'),
            countTimer;

            function timer(){
                countTimer = setInterval(function(){
                    var countNext = thisCount++;
                    self.text(countNext);

                    if( countNext == countMax){
                        clearInterval(countTimer);
                    }
                },countSpeed);
            }
            timer();
        });
    });
});
//グラフアニメーション
// $('#skill').on('inview',function(event,isInView){
//     if(isInView){
//         $("#graph-html").each(function(){
//             $(this).prop('Counter',0).animate({
//                 Counter:$(this).text()
//             },{
//                 //スピードやアニメーションの設定
//                 duration: 2000,//2000=2秒
//                 easing: 'swing',//動きの種類
//                 step:function(now){
//                     $(this).text(Math.ceil(now));
//                 }
//             });
//         });
//     }
// });
