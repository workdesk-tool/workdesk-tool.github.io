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

//smooth scroll
$(function() {
	var offsetY = 0;
	var time = 500;
	var monitorAnchors = '#mon-bone, #mon-ortho, #mon-crown, #mon-veneer, #mon-lip';
	function monitorAnchorAdjust(target) {
		if (!target.is(monitorAnchors)) return 0;
		var nav = $('.fix_nav');
		if (!nav.length || !nav.is(':visible')) return 0;
		return -(nav.innerHeight() || 0);
	}
	function scrollToTarget(target, animate) {
		var targetY = Math.max(0, target.offset().top + offsetY + monitorAnchorAdjust(target));
		if (animate) {
			$('html,body').stop().animate({scrollTop: targetY}, time, 'swing');
		} else {
			$('html,body').scrollTop(targetY);
		}
	}
	$('a[href^="#"]').click(function() {
		var target = $(this.hash);
		if (!target.length) return ;
		scrollToTarget(target, true);
		return false;
	});
	$(window).on('load', function() {
		if (!location.hash) return;
		var target = $(location.hash);
		if (!target.length || !monitorAnchorAdjust(target)) return;
		scrollToTarget(target, false);
	});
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
//$(window).on('load resize', function(){
//	var tb_pc = window.matchMedia('(min-width: 768px)'),
//		nav = $('.gnav'),
//		f_nav = $('.fix_nav'),
//		navHeight = nav.innerHeight(),
//		navPos = nav.offset().top + navHeight,
//		fixedClass = 'is_fixed',
//		startPos = 0;
//
//	if(tb_pc.matches){
//		$(window).on('scroll', function() {
//			var value = $(this).scrollTop();
//			if (value > navPos) {
//				if ( value > startPos && value > navPos ) {
//					if(f_nav.hasClass(fixedClass)){
//						f_nav.removeClass(fixedClass);
//					}
//					/*if($('.gnav .trigger').hasClass('open')) {
//						$('.gnav .trigger.open').next().slideToggle('.3s');
//						$('.gnav .trigger').removeClass('open');
//					}*/
//				} else {
//					f_nav.addClass(fixedClass);
//				}
//			} else {
//				if(f_nav.hasClass(fixedClass)){
//					f_nav.removeClass(fixedClass);
//				}
//			}
//			startPos = value;
//		});
//	}
//});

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
	var tb_pc = window.matchMedia('(min-width: 768px)'),
		$dropdown = $('.trigger');

	function fadeOutMenu(){
		$dropdown.removeClass('open').next().slideUp();
	}
	function toggleMenu(){
		if(!$(this).hasClass('open')){ fadeOutMenu(); }
		$(this).toggleClass('open').next().slideToggle();
	}

	function bindMenu() {
		$dropdown.off('click');
		if(tb_pc.matches){
			$dropdown.on('click', toggleMenu);
		}
	}
	$(window).on('load resize', bindMenu);
	bindMenu();
	//別の場所をクリックすると閉じる処理
	$(document).on('click touchend', function(event) {
		if (!$(event.target).closest('body').length) {
			fadeOutMenu();
		}
	});
});

// perfect-scrollbar
$(function(){
	var ps = new PerfectScrollbar('.box_risk01 .box');
	var ps = new PerfectScrollbar('.box_invisalign .box');
});

// matchHeight
$(function() {
	$('.row_default06 .col .ttl, .row_default06_1240px .col .ttl, .row_default07 .col .ttl, .row_default07_1240px .col .ttl').matchHeight();
	$('.mh').matchHeight();
	$('.row__about01 .ttl').matchHeight();
	$('.row__about01 .box').matchHeight();
	$('.row_gingiva01 .box').matchHeight();
	$('.row_gingiva01 .ttl').matchHeight();
	$('.row_clinic06 .ttl').matchHeight();
	$('.qa_common .box_q .box,.qa_common .box_q .txt').matchHeight();
});

//症例開閉
// $(function() {
// 	$('.btn_case01').on('click', function(){
// 		$(this).next().slideToggle();
// 		$(this).toggleClass('open');
// 	});
// });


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
	$('.box_qa02 .box_q .height').matchHeight();
	$('.box_qa02 .box_q').on('click', function(){
		$(this).next().slideToggle();
		$(this).parent().toggleClass('open');
	});
	$('.box_qa02.first .box_q').trigger('click');
});


//ページを全て読み込んだ後にアンカーリンク動作
$(function(){
	//現在のページURLのハッシュ部分を取得
	const hash = location.hash;

	//ハッシュ部分がある場合の条件分岐
	if(hash){
		//ページ遷移後のスクロール位置指定
		$("html, body").stop().scrollTop(0);
		//処理を遅らせる
		setTimeout(function(){
			//リンク先を取得
			const target = $(hash),
			//リンク先までの距離を取得
			position = target.offset().top;
			//指定の場所までスムーススクロール
			$("html, body").animate({scrollTop:position}, 500, "swing");
		});
	}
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

//症例ページの画像スライド
jQuery(function($) {
let currentGroup = null;
let currentIndex = 0;
$('.case-lightbox').on('click', function(e) {
e.preventDefault();
// データを取得
const before = $(this).data('before');
const after = $(this).data('after');
currentGroup = [before, after];
// クリックされた方の画像から開始
if ($(this).attr('href') === after) {
currentIndex = 1;
} else {
currentIndex = 0;
}
showLightbox();
});
function showLightbox() {
const modal = $('<div class="wrap_case04 lightbox-modal active">' +
'<div class="lightbox-content">' +
'<img class="lightbox-img" src="' + currentGroup[currentIndex] + '">' +
'<button class="lightbox-close">×</button>' +
'<button class="lightbox-nav lightbox-prev">❮</button>' +
'<button class="lightbox-nav lightbox-next">❯</button>' +
'<div class="lightbox-label">' + (currentIndex === 0 ? 'Before' : 'After') + '</div>' +
'</div>' +
'</div>');
$('body').append(modal);
// ラベルを更新
const labelEl = modal.find('.lightbox-label');
if (currentIndex === 0) {
labelEl.text('Before').removeClass('after');
} else {
labelEl.text('After').addClass('after');
}
// 閉じるボタン
modal.on('click', '.lightbox-close', function() {
modal.remove();
});
// 背景クリック
modal.on('click', function(e) {
if (e.target === this) {
modal.remove();
}
});
// 次へ
modal.on('click', '.lightbox-next', function() {
currentIndex = (currentIndex + 1) % currentGroup.length;
modal.find('.lightbox-img').attr('src', currentGroup[currentIndex]);
modal.find('.lightbox-label').text(currentIndex === 0 ? 'Before' : 'After')
.toggleClass('after', currentIndex === 1);
});
// 前へ
modal.on('click', '.lightbox-prev', function() {
currentIndex = (currentIndex - 1 + currentGroup.length) % currentGroup.length;
modal.find('.lightbox-img').attr('src', currentGroup[currentIndex]);
modal.find('.lightbox-label').text(currentIndex === 0 ? 'Before' : 'After')
.toggleClass('after', currentIndex === 1);
});
}
});

