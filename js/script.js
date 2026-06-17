$(document).ready(function(){
    //팝업열기
    $('.popOpen').click(function(){
        $('.popup').animate({
            top:'120px'
        })
    })
    //팝업창 닫기
    $('.close').click(function(){
        $('.popup').animate({
            top:'-400px'
        })
    })
/* //서브네비게이션 열리고 닫히기
    $('.mainNav').hover(function(){
        $('.subNav, .subBg').stop().slideToggle()
    }) */
    //서브네비게이션 열리고 닫히기
    $('.mainNav > ul >li').mouseenter(function(){
        $(this).children('a').css({backgroundColor: '#e31a40', color: '#fff'}).parent()
        sibilings().children('a').css({backgroundColor: '#fff', color: '#e31a40'})
    })
    $('mainNav').mouseenter(function(){
        $('.subNav, .subBg').stop().slideDown()
    })
    $('.mainNav').mouseleave(function(){
        $('.subNav .subbg').stop().slideUp(function(){
            $('.subNav > ul > li > a').css({backgroundColor: '#fff', color: '#e31a40'})
        })
    })
    //위로 계속 움직이는 슬라이드
    var num = 1
    setInterval(function(){
        if(num < 3){
            $('.slide ul').animate({
                top: '-100%'}, function(){
                    $('.slide ul li').first().appendTo('.slide ul')
                    $('.slide ul').css({top : 0})
                })
            num++
        }else{
            $('.slide ul').animate({
                top: 0
            })
            num = 1
        }
    }, 3000)
    //패밀리 사이트 열고 닫기
    $('.fSite > a').click(function(){
        $('.fSite ul').toggle()
    })
})