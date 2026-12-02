(() => {
  const screens = [...document.querySelectorAll('.screen')];
  const byId = id => document.getElementById(id);
  let name = 'Shiwani';
  const applyName = value => {
    const clean = (value || '').trim().slice(0, 24);
    if (!clean || !/^[\p{L}\p{N} .'-]{1,24}$/u.test(clean)) return;
    name = clean;
    document.querySelectorAll('.friend-name').forEach(el => el.textContent = name);
    document.title = `For ${name} 💗`;
  };
  const nameInput = byId('nameInput');
  nameInput.addEventListener('input', () => applyName(nameInput.value));
  const photoInput = byId('photoInput');
  const friendPhoto = byId('friendPhoto');
  photoInput.addEventListener('change', () => {
    const file = photoInput.files && photoInput.files[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      friendPhoto.src = reader.result;
      friendPhoto.hidden = false;
    };
    reader.readAsDataURL(file);
  });

  function show(id) {
    screens.forEach(screen => screen.classList.toggle('active', screen.id === id));
    if (id === 'celebration') celebrate();
  }

  byId('startBtn').addEventListener('click', () => show('sorry'));
  byId('questionBtn').addEventListener('click', () => show('question'));
  byId('yesBtn').addEventListener('click', () => show('celebration'));
  byId('againBtn').addEventListener('click', () => show('welcome'));
  byId('restartBtn').addEventListener('click', () => show('welcome'));

  const noBtn = byId('noBtn');
  const buttonArea = byId('buttonArea');
  const noMessage = byId('noMessage');
  const messages = ['Please na! 🥺', 'Ek chance aur! 😭', 'Maan bhi jao! 💗', 'Bestie please! 🥹'];
  let noCount = 0;
  function dodge(event) {
    if (event) event.preventDefault();
    noMessage.textContent = messages[noCount % messages.length];
    noCount++;
    const area = buttonArea.getBoundingClientRect();
    const btn = noBtn.getBoundingClientRect();
    const maxX = Math.max(0, area.width - btn.width);
    const maxY = 25;
    const x = Math.random() * maxX - maxX / 2;
    const y = (Math.random() * maxY) - maxY / 2;
    noBtn.style.transform = `translate(${x}px, ${y}px) rotate(${Math.random() * 14 - 7}deg)`;
    noBtn.style.transition = 'transform .22s cubic-bezier(.2,.8,.2,1)';
  }
  noBtn.addEventListener('pointerdown', dodge);
  noBtn.addEventListener('click', dodge);

  let audioContext = null, musicOn = false, musicTimer = null, noteIndex = 0;
  const toggle = byId('musicToggle');
  function playNote() {
    if (!audioContext || !musicOn) return;
    const notes = [523.25, 659.25, 783.99, 659.25];
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc.type = 'sine'; osc.frequency.value = notes[noteIndex++ % notes.length];
    gain.gain.setValueAtTime(.0001, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(.035, audioContext.currentTime + .04);
    gain.gain.exponentialRampToValueAtTime(.0001, audioContext.currentTime + .35);
    osc.connect(gain); gain.connect(audioContext.destination);
    osc.start(); osc.stop(audioContext.currentTime + .36);
  }
  toggle.addEventListener('click', async () => {
    if (!audioContext) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) { toggle.textContent = '×'; toggle.title = 'Audio unavailable'; return; }
      audioContext = new AudioCtx();
    }
    if (audioContext.state === 'suspended') await audioContext.resume();
    musicOn = !musicOn;
    toggle.textContent = musicOn ? '♫' : '♪';
    toggle.setAttribute('aria-label', musicOn ? 'Mute music' : 'Turn music on');
    if (musicOn) { playNote(); musicTimer = setInterval(playNote, 520); }
    else { clearInterval(musicTimer); musicTimer = null; }
  });

  function celebrate() {
    const layer = byId('confettiLayer');
    layer.replaceChildren();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const colors = ['#ff7098','#ffc857','#a5d8a0','#b69cff','#ff9e80','#fff'];
    for (let i = 0; i < 42; i++) {
      const bit = document.createElement('i');
      bit.className = 'confetti';
      bit.style.left = `${Math.random() * 100}%`;
      bit.style.background = colors[i % colors.length];
      bit.style.setProperty('--dur', `${3.2 + Math.random() * 3.2}s`);
      bit.style.setProperty('--drift', `${Math.random() * 130 - 65}px`);
      bit.style.animationDelay = `${Math.random() * 1.8}s`;
      if (i % 4 === 0) { bit.style.width = '10px'; bit.style.height = '10px'; bit.style.borderRadius = '50%'; }
      layer.appendChild(bit);
    }
  }

  // Optional photo customization: add ?name=Name to the URL; image can be added later in the HTML.
  const params = new URLSearchParams(location.search);
  const customName = params.get('name');
  if (customName) { nameInput.value = customName; applyName(customName); }
})();
