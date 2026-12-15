//telリンク無効
$(function(){
	var ua = navigator.userAgent.toLowerCase();
	var isMobile = /iphone/.test(ua)||/android(.+)?mobile/.test(ua);
	if (!isMobile) {
		$('a[href^="tel:"]').on('click', function(e) {
		e.preventDefault();
	});
	} else {
		$('.risk').addClass('sp');
		$('.box_risk01').addClass('sp');
	}
});
//ipad判定
$(function() {
	var ua = window.navigator.userAgent.toLowerCase();
	if(ua.indexOf('ipad') > -1
		|| ua.indexOf('macintosh') > -1 && 'ontouchend' in document){
		// iPad用の処理
		$('.main_img').addClass('tab');
		$('.risk').addClass('tab');
		$('.parallax').addClass('tab');
	}
});

// iOS用のparallax対策
$(function() {
	var device = navigator.userAgent;
	if (device.indexOf('iPhone') !== -1 || device.indexOf('iPad') !== -1) {
		$(".home .parallax").addClass('is_ios');
	}
});


//pagetop
$(function() {
	var tb_pc = window.matchMedia('(min-width: 768px)');
	if(tb_pc.matches){
		$(".pagetop").hide();
		$(window).scroll(function () {
			var s = $(this).scrollTop();
			var m = 100;
			if(s > m) {
				$(".pagetop").fadeIn('slow');
			} else if(s < m) {
				$(".pagetop").fadeOut('slow');
			}
		});
	}
});

//fix_navを作成するとき
$(window).on('load resize', function(){
	var tb_pc = window.matchMedia('(min-width: 768px)'),
		nav = $('.gnav'),
		f_nav = $('.fix_nav'),
		navHeight = nav.innerHeight(),
		navPos = nav.offset().top + navHeight,
		fixedClass = 'is_fixed';

	if(tb_pc.matches){
		// スクロールで fix_nav 固定
		$(window).off('scroll.navFix').on('scroll.navFix', function() {
			var value = $(this).scrollTop();

			if (value > navPos) {
				f_nav.addClass(fixedClass);
			} else {
				f_nav.removeClass(fixedClass);
			}
		});
	}
});


//spmenu
$(function() {
	$('.btn_gnav_sp').on('click', function(){
		$('body').toggleClass('open');
	});
	$('.gnav_sp li:not(.nav_drawer) > a, .gnav_sp .nav_sub a').on('click', function(){
		$('body').toggleClass('open');
	});
	$('.bg_gnav').on('click', function(){
		$('body').toggleClass('open');
	});
});
//submenu
$(function(){
	var $dropdown = $('.gnav_sp .trigger');

	function toggleMenu(){
		$(this).toggleClass('open').next('.nav_sub').stop(true, true).slideToggle();
	}

	// 最初から全部オープン
	$dropdown.addClass('open').next('.nav_sub').show();

	// triggerをクリックした時だけ開閉
	$dropdown.on('click', function(e){
		e.preventDefault();
		toggleMenu.call(this);
	});
});

// perfect-scrollbar
$(function(){
	var ps = new PerfectScrollbar('.gnav_sp');
});
$(function () {
	$('.js-psbar').each(function () {
		new PerfectScrollbar(this);
	});
});
$(function () {
	// リスク・副作用（フッター）のスクロール枠。初期化しないと overflow:hidden で読めない
	$('.box_risk01 .box').each(function () {
		new PerfectScrollbar(this);
	});
});

// matchHeight
$(function() {
	$('.row_default06 .col .ttl, .row_default06_1240px .col .ttl, .row_default07 .col .ttl, .row_default07_1240px .col .ttl').matchHeight();
	$('.mh').matchHeight();
});

//アコーディオン
$(function(){
	var $toggle = $( '.js_acc_toggle' );
	var $item = $( '.js_acc_item' );
	var openClass = 'is_open';

	$toggle.on( 'click', function() {
		if ( $( this ).hasClass( openClass ) ) {
			$( this ).removeClass( openClass );
			$( this ).next( $item ).slideUp();
		} else {
			$( this ).addClass( openClass );
			$( this ).next( $item ).slideDown();
		}
	});
});

//scroll hint
$(function() {
	new ScrollHint('.js-scrollable', {
		i18n: {
			scrollable: 'スクロール'
		}
	});
});


//box_qa03
$(function() {
	$('.box_qa .box_q .height').matchHeight();
	$('.box_qa .box_q').on('click', function(){
		$(this).next().slideToggle();
		$(this).parent().toggleClass('open');
	});
	$('.box_qa.first .box_q').trigger('click');
});

//smooth scroll / アンカーリンク（固定ヘッダー補正＋遅延読込のズレ補正）
$(function() {
	var time = 500;
	var token = 0;

	// 固定ヘッダーの高さ（PC: .fix_nav / SP: 固定されたheader）
	function getFixedOffset() {
		var $fix = $('.fix_nav');
		if ($fix.length && $fix.css('display') !== 'none') return $fix.outerHeight();
		var $head = $('header').first();
		if ($head.css('position') === 'fixed') return $head.outerHeight();
		return 0;
	}

	function scrollToTarget($target) {
		var my = ++token;
		var getY = function() {
			return Math.max(0, Math.round($target.offset().top - getFixedOffset()));
		};
		// ユーザーが自分でスクロールしたら中断
		var cancel = function() { token++; $('html,body').stop(true); };
		$(window).one('wheel.anchor touchstart.anchor keydown.anchor', cancel);

		$('html,body').stop(true).animate({scrollTop: getY()}, {
			duration: time,
			easing: 'swing',
			// lazy画像の読み込みで高さが変わっても、毎フレーム終点を取り直す
			step: function(now, fx) {
				if (fx.prop === 'scrollTop') fx.end = getY();
			}
		}).promise().done(function() {
			// 到着後に読み込まれた画像分のズレを約1.5秒間補正
			var n = 0;
			(function settle() {
				if (my !== token) return;
				var d = getY() - $(window).scrollTop();
				if (Math.abs(d) > 2) $(window).scrollTop(getY());
				if (++n < 15) setTimeout(settle, 100);
				else $(window).off('.anchor');
			})();
		});
	}

	// ページ内リンクのクリック（gnav内外・PC/SP共通）
	$('a[href^="#"]').on('click', function() {
		var $target = $(this.hash);
		if (!$target.length) return;
		scrollToTarget($target);
		return false;
	});

	// 他ページ・URL直打ちで #xxx 付きで開いたとき
	$(window).on('load', function() {
		var hash = location.hash;
		if (!hash) return;
		var $target = $(hash);
		if (!$target.length) return;
		$('html, body').stop().scrollTop(0);
		setTimeout(function() { scrollToTarget($target); }, 100);
	});
});


//ページのスラッグを所得
//特定のページのみ反映したい場合下記を使用
//var $url_dir = location.href.split("/");
//$url_dir = $url_dir[$url_dir.length -2];
//
//if ($url_dir == 'スラッグ') {
//	$(function(){
//		
//	});
//}


// luminous
$(function(){
	new LuminousGallery(document.querySelectorAll('.zoom'));
});


//slide_case01
$(function(){
	$('.slide_case01').slick({
		dots: true,
		arrows: true,
		autoplay: false,
		adaptiveHeight: true,
		slidesToShow: 1,
		slidesToScroll: 1,
		autoplaySpeed: 5000,
		pauseOnFocus: false,
		pauseOnHover: false,
		draggable: false,
		speed: 1200
	});
});
