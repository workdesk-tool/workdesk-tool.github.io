// perfect-scrollbar
$(function(){
	var ps = new PerfectScrollbar('.index_news ul');
});

//メインイメージ
$(function(){
	$('.main_img .slide_main').slick({
		arrows: true,
		autoplay: true,
		adaptiveHeight: false,
		slidesToShow: 1,
		slidesToScroll: 1,
		autoplaySpeed: 5000,
		pauseOnFocus: true,
		pauseOnHover: false,
		draggable: true,
		swipe:true,
		fade: true,
		speed: 1200,
	});
});

//aos
$(function(){
	AOS.init({
		offset: 200,
		duration: 500,
		easing: 'ease-in-sine',
		delay: 10,
	});
	/* AOS + lazyload bug fix */
    document.querySelectorAll('img').forEach((img) =>
        img.addEventListener('load', () =>
            AOS.refresh()
        )
    );
});

$(function(){
	$(function(){
		$('.slide__feature01 ul').slick({
			arrows: false,
			autoplay: true,
			autoplaySpeed: 0,
			pauseOnFocus: false,
			pauseOnHover: false,
			draggable: false,
			cssEase: 'linear',
			speed: 30000,
			variableWidth: true,
			responsive: [
				{
					breakpoint: 768, //767px以下のサイズに適用
					settings: {
						speed: 10000,
					}
				},
			]
		});
	});
});

$(function(){
	$(function(){
		$('.slide__insta01 ul').slick({
			arrows: false,
			autoplay: true,
			autoplaySpeed: 0,
			pauseOnFocus: false,
			pauseOnHover: false,
			draggable: false,
			cssEase: 'linear',
			speed: 30000,
			variableWidth: true,
			responsive: [
				{
					breakpoint: 768, //767px以下のサイズに適用
					settings: {
						speed: 10000,
					}
				},
			]
		});
	});
});
// slide__youtube
$(function() {
	$('.slide__youtube ul').slick({
		arrows: true,
		dots: false,
		autoplay: false,
		slidesToShow: 3,
		slidesToScroll: 1,
		responsive: [
			{
				breakpoint: 768, //767px以下のサイズに適用
				settings: {
					slidesToShow: 1,
				}
			}
		]
	});
});

// .s_10 .accordion_one
$(function(){
  //.accordion_oneの中の.accordion_headerがクリックされたら
  $('.s_10 .accordion_one .accordion_header').click(function(){
    //クリックされた.accordion_oneの中の.accordion_headerに隣接する.accordion_innerの横幅を開いたり閉じたりする。
    $(this).next().animate({width:'toggle'});
    $(this).toggleClass("open");
    //クリックされた.accordion_oneの中の.accordion_header以外の.accordion_oneの中の.accordion_headerに隣接する.accordion_oneの中の.accordion_innerを閉じる
    $('.s_10 .accordion_one .accordion_header').not($(this)).next().animate({width:'hide'});
    $('.s_10 .accordion_one .accordion_header').not($(this)).removeClass("open");
    $('.s_10 .accordion_one .accordion_header.stay').not($(this)).toggleClass("open");
  });
});

// .s_04 .accordion_one
$(function(){
  //.accordion_oneの中の.accordion_headerがクリックされたら
  $('.s_04 .accordion_one .accordion_header').click(function(){
    //クリックされた.accordion_oneの中の.accordion_headerに隣接する.accordion_innerが開いたり閉じたりする。
    $(this).next('.accordion_inner').slideToggle();
    $(this).toggleClass("open");
    //クリックされた.accordion_oneの中の.accordion_header以外の.accordion_oneの中の.accordion_headerに隣接する.accordion_oneの中の.accordion_innerを閉じる
    $('.s_04 .accordion_one .accordion_header').not($(this)).next('.accordion_one .accordion_inner').slideUp();
    $('.s_04 .accordion_one .accordion_header').not($(this)).removeClass("open");
    $('.s_04 .accordion_one .accordion_header.stay').not($(this)).toggleClass("open");
  });
});