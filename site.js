// An invite arrives after the # in the address, so the code never leaves the phone it was opened on.
var code = (location.hash.slice(1) || '').toUpperCase(), phone = /Android/i.test(navigator.userAgent);
function byId(id) { return document.getElementById(id); }
if (/^[0-9A-Z]{10}$/.test(code)) {
  byId('invited').hidden = false; byId('pitch').hidden = true; byId('code').textContent = code.slice(0, 5) + ' ' + code.slice(5);
  byId('open').href = phone ? 'intent://join/' + code + '#Intent;scheme=app.courtside.badminton;package=app.courtside.badminton;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;end' : '#' + code;
  document.title = "You're invited to play on Rivalkin";
}
if (!phone) byId('fine').textContent = 'Android only for now. Open this page on your Android phone to install it.';
addEventListener('hashchange', function () { location.reload(); });
