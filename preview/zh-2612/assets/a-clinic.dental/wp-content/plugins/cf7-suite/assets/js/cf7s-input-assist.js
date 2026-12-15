/**
 * CF7 Suite 入力補助
 *
 * CF7 のタグへ class:cf7s-* を付けると、対応する autocomplete と
 * inputmode を補う。既存の属性は尊重し、フォームの送信処理は変更しない。
 */
( function () {
	'use strict';

	if ( window.CF7S_INPUT_ASSIST_BOUND ) {
		return;
	}
	window.CF7S_INPUT_ASSIST_BOUND = true;

	var RULES = [
		{ className: 'cf7s-name', autocomplete: 'name' },
		{ className: 'cf7s-name-family', autocomplete: 'family-name' },
		{ className: 'cf7s-name-given', autocomplete: 'given-name' },
		{ className: 'cf7s-company', autocomplete: 'organization' },
		{ className: 'cf7s-email', autocomplete: 'email', inputmode: 'email' },
		{ className: 'cf7s-tel', autocomplete: 'tel', inputmode: 'tel' },
		{ className: 'cf7s-zip', autocomplete: 'postal-code', inputmode: 'numeric' },
		{ className: 'cf7s-pref', autocomplete: 'address-level1' },
		{ className: 'cf7s-city', autocomplete: 'address-level2' },
		{ className: 'cf7s-town', autocomplete: 'address-line1' },
		{ className: 'cf7s-address', autocomplete: 'street-address' }
	];

	function hasClass( field, className ) {
		return !! ( field && field.closest && field.closest( '.' + className ) );
	}

	function setIfMissing( field, name, value ) {
		if ( ! field.hasAttribute( name ) ) {
			field.setAttribute( name, value );
		}
	}

	function apply( scope ) {
		var fields = scope.querySelectorAll( 'input, textarea' );

		Array.prototype.forEach.call( fields, function ( field ) {
			if ( 'hidden' === field.type ) {
				return;
			}

			RULES.forEach( function ( rule ) {
				if ( ! hasClass( field, rule.className ) ) {
					return;
				}
				if ( rule.autocomplete ) {
					setIfMissing( field, 'autocomplete', rule.autocomplete );
				}
				if ( rule.inputmode ) {
					setIfMissing( field, 'inputmode', rule.inputmode );
				}
			} );
		} );
	}

	function normalizeTelephone( value ) {
		return String( value == null ? '' : value )
			.replace( /[０-９]/g, function ( ch ) {
				return String.fromCharCode( ch.charCodeAt( 0 ) - 0xfee0 );
			} )
			.replace( /[ー―－‐]/g, '-' );
	}

	function onBlur( event ) {
		var field = event.target;
		if ( ! field || 'INPUT' !== field.tagName || ! hasClass( field, 'cf7s-tel' ) ) {
			return;
		}

		var normalized = normalizeTelephone( field.value );
		if ( normalized !== field.value ) {
			field.value = normalized;
			field.dispatchEvent( new Event( 'change', { bubbles: true } ) );
		}
	}

	function init( scope ) {
		apply( scope || document );
	}

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', function () {
			init( document );
		} );
	} else {
		init( document );
	}

	// CF7 が送信結果を描画した後も、同じフォームに属性を補う。
	document.addEventListener( 'wpcf7submit', function ( event ) {
		init( event.target || document );
	}, false );
	document.addEventListener( 'blur', onBlur, true );
} )();
