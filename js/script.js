$(".btns>li").click(function(){
 $(this).addClass("active");
 $(this).siblings().removeClass("active");
 /*필터기능 지역변수*/
 let a=$(this).attr('data-filter');
 $(".contents").isotope({filter:a});
})

//플러그인
$(".contents").isotope({
 itemSelector:'.box',
})
setTimeout(function(){$(".contents").isotope('layout');},100)//높이인식을(시차) 위한 한번더 불러주기

$(".fancybox").fancybox();


$(".m_nav").hide();
$(".m_btn").click(function(){
 $(".m_nav").slideToggle() 
})