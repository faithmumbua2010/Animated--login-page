const chars = document.querySelectorAll('[data-char]');

document.addEventListener('mousemove', (e) => {
  chars.forEach(char => {
    const rect = char.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height * 0.35; // roughly eye height

    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const angle = Math.atan2(dy, dx);
    const dist = Math.min(Math.hypot(dx, dy) / 25, 3.5); // pupil travel distance

    const pupils = char.querySelectorAll('.pupil');
    pupils.forEach(p => {
      p.style.transform = `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist}px)`;
    });

    // subtle body tilt toward cursor
    const tiltMax = 6;
    const tilt = Math.max(-tiltMax, Math.min(tiltMax, dx / 60));
    char.style.transform = `rotate(${tilt}deg)`;
  });
});

// password show/hide
const pwInput = document.getElementById('password');
const toggleEye = document.getElementById('toggleEye');
toggleEye.addEventListener('click', () => {
  pwInput.type = pwInput.type === 'password' ? 'text' : 'password';
  toggleEye.style.opacity = pwInput.type === 'password' ? '1' : '0.5';
});