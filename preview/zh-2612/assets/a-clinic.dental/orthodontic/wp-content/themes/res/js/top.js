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
		pauseOnHover: true,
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
// slide__youtube
$(function() {
	$('.slide_youtube ul').slick({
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

$(function(){
	var slider = ".slide_clinic01 .slide_main"; // スライダー
	var thumbnailItem = ".slide_clinic01 .slide_thumbnail li"; // サムネイル画像アイテム

	// サムネイル画像アイテムに data-index でindex番号を付与
	$(thumbnailItem).each(function(){
	var index = $(thumbnailItem).index(this);
	$(this).attr("data-index",index);
	});

	// スライダー初期化後、カレントのサムネイル画像にクラス「thumbnail-current」を付ける
	// 「slickスライダー作成」の前にこの記述は書いてください。
	$(slider).on('init',function(slick){
	var index = $(".slide_clinic01 .slide-item.slick-slide.slick-current").attr("data-slick-index");
	$(thumbnailItem+'[data-index="'+index+'"]').addClass("thumbnail-current");
	});

	//slickスライダー初期化  
	$(slider).slick({
		autoplay: true,
		arrows: true,
		autoplaySpeed: 5000,
		slidesToShow: 1,
		slidesToScroll: 1,
		fade: true,
		waitForAnimate: false,
	});
	//サムネイル画像アイテムをクリックしたときにスライダー切り替え
	$(thumbnailItem).on('click',function(){
		var index = $(this).attr("data-index");
		$(slider).slick("slickGoTo",index,false);
	});

	//サムネイル画像のカレントを切り替え
	$(slider).on('beforeChange',function(event,slick, currentSlide,nextSlide){
	$(thumbnailItem).each(function(){
		$(this).removeClass("thumbnail-current");
	});
	$(thumbnailItem+'[data-index="'+nextSlide+'"]').addClass("thumbnail-current");
	});
});