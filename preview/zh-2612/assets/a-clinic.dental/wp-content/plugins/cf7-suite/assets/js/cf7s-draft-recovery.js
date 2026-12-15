/**
 * 通信断でCF7へ届かなかった送信内容を、ブラウザに一時保存して次回アクセス時に回復する。
 */
( function () {
	'use strict';

	var config = window.CF7S_DRAFT;
	if ( ! config || ! window.localStorage ) {
		return;
	}

	function formId( form ) {
		var input = form.querySelector( 'input[name="_wpcf7"]' );
		return input ? String( input.value || '' ) : '';
	}

	function key( form ) {
		var id = formId( form );
		return id ? 'cf7s_draft_' + window.location.pathname + '_' + id : '';
	}

	function makeId() {
		if ( window.crypto && window.crypto.getRandomValues ) {
			var bytes = new Uint8Array( 24 );
			window.crypto.getRandomValues( bytes );
			return Array.prototype.map.call( bytes, function ( value ) { return ( '0' + value.toString( 16 ) ).slice( -2 ); } ).join( '' );
		}
		return String( Date.now() ) + '_' + Math.random().toString( 36 ).slice( 2, 14 );
	}

	function eventForm( event ) {
		var target = event.target;
		if ( ! target || ! target.matches ) { return null; }
		return target.matches( 'form.wpcf7-form' ) ? target : target.querySelector( 'form.wpcf7-form' );
	}

	function submissionInput( form ) {
		var input = form.querySelector( 'input[name="cf7s_submit_id"]' );
		if ( ! input ) {
			input = document.createElement( 'input' );
			input.type = 'hidden';
			input.name = 'cf7s_submit_id';
			form.appendChild( input );
		}
		return input;
	}

	function values( form ) {
		var data = {};
		var fields = form.querySelectorAll( 'input, textarea, select' );
		Array.prototype.forEach.call( fields, function ( field ) {
			var name = field.name;
			if ( ! name || '_' === name.charAt( 0 ) || 'file' === field.type || 'submit' === field.type || 'button' === field.type || 'password' === field.type ) {
				return;
			}
			if ( ( 'checkbox' === field.type || 'radio' === field.type ) && ! field.checked ) {
				return;
			}
			var value = 'select-multiple' === field.type
				? Array.prototype.map.call( field.options, function ( option ) { return option.selected ? option.value : null; } ).filter( function ( value ) { return null !== value; } )
				: field.value;
			if ( Object.prototype.hasOwnProperty.call( data, name ) ) {
				data[ name ] = Array.isArray( data[ name ] ) ? data[ name ] : [ data[ name ] ];
				data[ name ].push( value );
			} else {
				data[ name ] = value;
			}
		} );
		return data;
	}

	function persist( form ) {
		var storageKey = key( form );
		if ( ! storageKey ) {
			return;
		}
		try {
			var previous = JSON.parse( window.localStorage.getItem( storageKey ) || '{}' );
			var id = previous.id || makeId();
			submissionInput( form ).value = id;
			window.localStorage.setItem( storageKey, JSON.stringify( {
				id: id,
				formId: formId( form ),
				fields: values( form ),
				savedAt: Date.now()
			} ) );
		} catch ( error ) {}
	}

	function restore( form, draft ) {
		Object.keys( draft.fields || {} ).forEach( function ( name ) {
			var stored = draft.fields[ name ];
			var wanted = Array.isArray( stored ) ? stored.map( String ) : [ String( stored ) ];
			var fields = form.querySelectorAll( 'input, textarea, select' );
			Array.prototype.forEach.call( fields, function ( field ) {
				if ( field.name !== name ) {
					return;
				}
				if ( 'checkbox' === field.type || 'radio' === field.type ) {
					field.checked = -1 !== wanted.indexOf( field.value );
				} else if ( 'select-multiple' === field.type ) {
					Array.prototype.forEach.call( field.options, function ( option ) { option.selected = -1 !== wanted.indexOf( option.value ); } );
				} else {
					field.value = wanted[ 0 ] || '';
				}
				field.dispatchEvent( new Event( 'input', { bubbles: true } ) );
				field.dispatchEvent( new Event( 'change', { bubbles: true } ) );
			} );
		} );
	}

	function notice( form ) {
		var message = document.createElement( 'p' );
		message.className = 'cf7s-draft-notice';
		message.textContent = config.message;
		form.insertBefore( message, form.firstChild );
	}

	function recover( form ) {
		var storageKey = key( form );
		if ( ! storageKey ) {
			return;
		}
		var draft;
		try { draft = JSON.parse( window.localStorage.getItem( storageKey ) || 'null' ); } catch ( error ) { return; }
		if ( ! draft || ! draft.id || ! draft.fields ) {
			return;
		}
		if ( String( draft.formId ) !== formId( form ) || ! draft.savedAt || Date.now() - draft.savedAt > 7 * 86400000 ) {
			window.localStorage.removeItem( storageKey );
			return;
		}
		restore( form, draft );
		notice( form );
		// DB保存は、利用者が確認してCF7へ通常送信したときだけ行う。
	}

	function unlock( form ) {
		if ( ! form || ! form.dataset.cf7sSubmitting ) {
			return;
		}
		Array.prototype.forEach.call( form.querySelectorAll( 'button[type="submit"], input[type="submit"]' ), function ( button ) {
			button.disabled = '1' === button.dataset.cf7sWasDisabled;
			delete button.dataset.cf7sWasDisabled;
		} );
		form.removeAttribute( 'aria-busy' );
		delete form.dataset.cf7sSubmitting;
	}

	function lock( form ) {
		if ( form.dataset.cf7sSubmitting ) {
			return false;
		}
		form.dataset.cf7sSubmitting = '1';
		form.setAttribute( 'aria-busy', 'true' );
		Array.prototype.forEach.call( form.querySelectorAll( 'button[type="submit"], input[type="submit"]' ), function ( button ) {
			button.dataset.cf7sWasDisabled = button.disabled ? '1' : '0';
			button.disabled = true;
		} );
		window.setTimeout( function () { unlock( form ); }, 30000 );
		return true;
	}

	function finishAfterServerReceipt( event ) {
		var form = eventForm( event );
		if ( ! form || ! form.matches || ! form.matches( 'form.wpcf7-form' ) ) {
			return;
		}
		var storageKey = key( form );
		if ( storageKey ) { window.localStorage.removeItem( storageKey ); }
		unlock( form );
	}

	/** 入力エラーは履歴として残しつつ、修正後の再送には新しい送信IDを使う。 */
	function renewAfterValidationError( event ) {
		var form = eventForm( event );
		var status = event.detail && event.detail.status ? event.detail.status : '';
		if ( ! form || ! form.matches || ! form.matches( 'form.wpcf7-form' ) || 'validation_failed' !== status ) {
			return;
		}
		var storageKey = key( form );
		if ( ! storageKey ) {
			return;
		}
		try {
			var draft = JSON.parse( window.localStorage.getItem( storageKey ) || '{}' );
			draft.id = makeId();
			window.localStorage.setItem( storageKey, JSON.stringify( draft ) );
			submissionInput( form ).value = draft.id;
		} catch ( error ) {}
	}

	document.addEventListener( 'click', function ( event ) {
		var button = event.target.closest ? event.target.closest( 'button[type="submit"], input[type="submit"]' ) : null;
		if ( button && button.form && button.form.classList.contains( 'wpcf7-form' ) ) { persist( button.form ); }
	}, true );
	document.addEventListener( 'submit', function ( event ) {
		if ( ! event.target.classList.contains( 'wpcf7-form' ) ) { return; }
		if ( ! lock( event.target ) ) { event.preventDefault(); return; }
		persist( event.target );
	}, true );
	document.addEventListener( 'wpcf7mailsent', finishAfterServerReceipt, false );
	document.addEventListener( 'wpcf7mailfailed', finishAfterServerReceipt, false );
	document.addEventListener( 'wpcf7spam', finishAfterServerReceipt, false );
	document.addEventListener( 'wpcf7submit', function ( event ) { unlock( eventForm( event ) ); renewAfterValidationError( event ); }, false );

	function boot() {
		Array.prototype.forEach.call( document.querySelectorAll( 'form.wpcf7-form' ), recover );
	}
	if ( 'loading' === document.readyState ) { document.addEventListener( 'DOMContentLoaded', boot ); } else { boot(); }
} )();
