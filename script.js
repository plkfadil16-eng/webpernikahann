// SPA Navigation
function goPage(id) {
    document.querySelectorAll('.page').forEach(pg => pg.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    document.querySelectorAll('.footer-menu button').forEach(btn => btn.classList.remove('active'));
    let idx = ['home', 'gallery', 'gift', 'maps', 'rsvp'].indexOf(id);
    if (idx >= 0) document.querySelectorAll('.footer-menu button')[idx].classList.add('active');
    window.scrollTo(0,0);
}

// Default page
goPage('home');

// Countdown
function updateCountdown() {
    var target = new Date('2025-10-31T00:00:00+07:00').getTime();
    var now = new Date().getTime();
    var distance = target - now;
    var days = Math.floor(distance / (1000 * 60 * 60 * 24));
    var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    var seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = days < 0 ? "00" : days;
    document.getElementById('hours').textContent = hours < 0 ? "00" : ("0" + hours).slice(-2);
    document.getElementById('minutes').textContent = minutes < 0 ? "00" : ("0" + minutes).slice(-2);
    document.getElementById('seconds').textContent = seconds < 0 ? "00" : ("0" + seconds).slice(-2);

    setTimeout(updateCountdown, 1000);
}
updateCountdown();

// Music control
function toggleMusic() {
    var audio = document.getElementById('music');
    var btn = document.getElementById('musicBtn');
    if (audio.paused) {
        audio.play();
        btn.classList.add('active');
    } else {
        audio.pause();
        btn.classList.remove('active');
    }
}

// QR popup
function showQRCode() {
    document.getElementById('qrPopup').classList.add('active');
}
function closeQRCode() {
    document.getElementById('qrPopup').classList.remove('active');
}

// RSVP handler
document.getElementById('rsvpForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Terima kasih sudah konfirmasi kehadiran!');
    this.reset();
});