// perfect-scrollbar
$(function(){
	if (document.querySelector('.index_news ul')) {
		var ps = new PerfectScrollbar('.index_news ul');
	}
});

//メインイメージ
$(function(){
	$('.main_img .slide__main01').slick({
		arrows: true,
		autoplay: true,
		adaptiveHeight: false,
		slidesToShow: 1,
		slidesToScroll: 1,
		autoplaySpeed: 5000,
		pauseOnFocus: false,
		pauseOnHover: false,
		draggable: false,
		fade: true,
		speed: 1200
	});
});

//モニタースライダー
$(function(){
	$('.slide__monitor01, .slide__monitor02').slick({
		arrows: true,
		dots: true,
		infinite: true,
		slidesToShow: 3,
		slidesToScroll: 1,
		initialSlide: 2,
		centerMode: true,
		centerPadding: '1.5625%',
		pauseOnFocus: false,
		speed: 600,
		responsive: [
			{
				breakpoint: 768,
				settings: {
					slidesToShow: 1,
					centerPadding: '5.76%'
				}
			}
		]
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
	$('.slide__improvement01, .slide__improvement02').slick({
		arrows: true, dots: false, infinite: true,
		slidesToShow: 3, slidesToScroll: 1,
		autoplay: false, speed: 600,
		responsive: [{ breakpoint: 768, settings: { slidesToShow: 1 } }]
	});

	// FOUC対策で初期化前スライドを display:none にしているため、
	// script.js の matchHeight が隠れた .mh を 0px で測る。slick 初期化後に測り直す。
	if ($.fn.matchHeight) { $.fn.matchHeight._update(); }

	/* AOS + lazyload bug fix */
    document.querySelectorAll('img').forEach((img) =>
        img.addEventListener('load', () =>
            AOS.refresh()
        )
    );
});

//YouTubeスライダー（clinic直下 / 医院紹介下 共通）
$(function(){
	var $sliders = $('.slide__youtube01');
	if (!$sliders.length) return;

	//YouTubeは再生領域が小さいと共有・後で見る等のUIを省くため、640幅で描画して枠に合わせて縮小する
	var fitYoutube = function(){
		$sliders.find('.movie').each(function(){
			var w = $(this).width();
			if (!w) return;
			$(this).find('iframe').css('transform', 'scale(' + (w / 640) + ')');
		});
	};

	// iframe は functions.php の res_lazy_oembed() で src を持たず data-src で出力される。
	// slick の infinite クローンで 1 スライダーあたり 11 本に増えるため、そのまま読ませると
	// 同じ動画へ 20 本以上のリクエストが同時に飛び、YouTube が 500 を返して何も表示されなくなる。
	// 表示中のスライドだけ src を入れ、画面外に出たら外す（同時に再生も止まる）。
	var syncMovies = function(slider){
		var $slider = $(slider);
		if (!$slider.data('ytArmed')) return;
		$slider.find('.slide').each(function(){
			var show = $(this).hasClass('slick-active');
			$(this).find('iframe').each(function(){
				if (show && !this.getAttribute('src')) {
					if (this.getAttribute('data-src')) {
						this.setAttribute('src', this.getAttribute('data-src'));
					}
				} else if (!show && this.getAttribute('src')) {
					this.setAttribute('data-src', this.getAttribute('src'));
					this.removeAttribute('src');
				}
			});
		});
		fitYoutube();
	};

	// init / setPosition を拾うため slick() より先にバインドする
	$sliders.on('afterChange setPosition', function(){
		syncMovies(this);
	});

	// slick はブレークポイントを跨ぐとスライドを作り直すため、src 付きの iframe が
	// そのままクローンされて一斉に読み込まれる。作り直しの前に一度すべて外しておく
	// （slick 自身の resize ハンドラより先に走らせる必要があるので slick() より前にバインド）。
	var wasSp = window.matchMedia('(max-width: 767px)').matches;
	$(window).on('resize orientationchange', function(){
		var isSp = window.matchMedia('(max-width: 767px)').matches;
		if (isSp === wasSp) return;
		wasSp = isSp;
		$sliders.find('iframe[src]').each(function(){
			this.setAttribute('data-src', this.getAttribute('src'));
			this.removeAttribute('src');
		});
	});

	$sliders.slick({
		arrows: true,
		dots: false,
		infinite: true,
		slidesToShow: 3,
		slidesToScroll: 1,
		autoplay: false,
		speed: 600,
		responsive: [{ breakpoint: 768, settings: { slidesToShow: 1 } }]
	});

	// スライダーが画面に入るまでは 1 本も読み込まない
	var arm = function(slider){
		$(slider).data('ytArmed', true);
		syncMovies(slider);
	};
	if (window.IntersectionObserver) {
		var io = new IntersectionObserver(function(entries){
			entries.forEach(function(entry){
				if (!entry.isIntersecting) return;
				io.unobserve(entry.target);
				arm(entry.target);
			});
		}, { rootMargin: '200px 0px' });
		$sliders.each(function(){ io.observe(this); });
	} else {
		$sliders.each(function(){ arm(this); });
	}

	fitYoutube();
	$(window).on('load resize', fitYoutube);
});

//医院紹介スライダー（メイン＋サムネイル）
$(function(){
	var $main = $('.slide__clinic01 .slide_main');
	if (!$main.length) return;
	var $thumb = $('.slide__clinic01 .slide_thumbnail li');
	// init は slick() より先にバインドしないと発火しない
	$main.on('init afterChange', function(e, slick, current){
		$thumb.removeClass('thumbnail-current').eq(current || 0).addClass('thumbnail-current');
	});
	$main.slick({
		arrows: true,
		dots: false,
		infinite: true,
		slidesToShow: 1,
		slidesToScroll: 1,
		autoplay: false,
		speed: 600
	});
	$thumb.on('click', function(){
		$main.slick('slickGoTo', $(this).data('index'));
	});
});

//Q&A アコーディオン（初期表示は1件目のみ開）
$(function(){
	$('.list__qa01 dt').on('click', function(){
		// slideToggle は「今の表示状態」で向きを決めるので、先にクラスを外すと逆に動く。
		// アニメーションを先に走らせてからクラスを切り替える。
		$(this).next('dd').stop(true, true).slideToggle(300);
		$(this).toggleClass('open');
	});
});
