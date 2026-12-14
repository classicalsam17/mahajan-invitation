const $ = s => document.querySelector( s );
// Add a photo: copy it into assets/family-moments/ and add a line here.
const moments = [
  ['m01', 'जुन्या आठवणी'], ['m02', 'एकत्र'], ['m03', 'मंगल क्षण'], ['m04', 'आपल्या घरी'], ['m05', 'वाढदिवसाचा घास'],
  ['m06', 'सणाचा आनंद'], ['m07', 'महाजन परिवार'], ['m08', 'लाडक्या सोबत'], ['m09', 'सोहळ्याची संध्याकाळ'], ['m10', 'वनभोजन'],
  ['m11', 'दर्शन यात्रा'], ['m12', 'आंब्याच्या झाडाखाली'], ['m13', 'डोंगरमाथ्यावर'], ['m14', 'आनंदाचा दिवस']
].map( ( [f, caption] ) => ( { src: `assets/family-moments/${f}.jpg`, caption } ) );
const contacts = [['उमाकांत महाजन', '7721911010'], ['उषा महाजन', '7261918317'], ['शशिकांत महाजन', '9422226585'], ['निशिकांत महाजन', '9890933502'], ['शर्मिला कुलकर्णी', '9405000688'], ['स्वाती कोर्टीकर', '9922202043']];
const message = 'नमस्कार, मी महाजन परिवाराच्या वाढदिवसाच्या सोहळ्यास सहपरिवार उपस्थित राहणार आहे.';
$( '#contacts' ).innerHTML = contacts.map( ( [n, p] ) => `<article class="reveal"><h2>${n}</h2><p lang="en">+91 ${p}</p><div class="row">
<a class="btn" lang="en" href="tel:+91${p}" aria-label="Call ${n}">📞 Call Now</a>
<a class="btn wa" lang="en" target="_blank" rel="noopener" href="https://wa.me/91${p}?text=${encodeURIComponent( message )}" aria-label="WhatsApp ${n}">💬 WhatsApp</a></div></article>` ).join( '' );

$( '#gallery' ).innerHTML = moments.map( ( m, i ) => `<button class="reveal" data-i="${i}"><img src="${m.src}" alt="${m.caption}" loading="lazy">${m.caption}</button>` ).join( '' );
const box = $( '#box' ); let at = 0;
function show( i ) { at = ( i + moments.length ) % moments.length; const m = moments[at], img = box.querySelector( 'img' ); img.src = m.src; img.alt = m.caption; box.querySelector( 'p' ).textContent = m.caption }
$( '#gallery' ).onclick = e => { const b = e.target.closest( 'button' ); if ( b ) { show( +b.dataset.i ); box.showModal() } };
box.onclick = e => { const s = e.target.dataset.step; if ( s ) show( at + +s ); else if ( e.target.id === 'close' || e.target === box ) box.close() };
box.onkeydown = e => { if ( e.key === 'ArrowLeft' ) show( at - 1 ); if ( e.key === 'ArrowRight' ) show( at + 1 ) };

const target = Date.parse( '2027-01-03T09:00:00+05:30' );
function tick() {
  const s = Math.floor( ( target - Date.now() ) / 1000 ), t = $( '#timer' );
  if ( s <= 0 ) { t.innerHTML = '<p class="big" lang="mr">सोहळा आनंदात पार पडला. आपल्या शुभेच्छांबद्दल धन्यवाद!</p>'; return clearInterval( clock ) }
  const v = [s / 86400, s / 3600 % 24, s / 60 % 60, s % 60].map( n => String( Math.floor( n ) ).padStart( 2, '0' ) );
  if ( !t.children.length ) t.innerHTML = ['Days', 'Hours', 'Minutes', 'Seconds'].map( l => `<div><b></b><small>${l}</small></div>` ).join( '' );
  t.querySelectorAll( 'b' ).forEach( ( b, i ) => {
    if ( b.textContent === v[i] ) return; b.textContent = v[i];
    if ( !matchMedia( '(prefers-reduced-motion: reduce)' ).matches ) b.animate( [{ opacity: 0, translate: '0 -10px' }, { opacity: 1, translate: '0 0' }], 350 )
  } )
}
const clock = setInterval( tick, 1000 ); tick();
