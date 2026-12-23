/* =========================================
   A NEW CHAPTER — 2027
   Interactive Cinematic Engine
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {
  // -----------------------------------------
  // 1. LOADING SCREEN
  // -----------------------------------------
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
    }, 800);
  });
  // Fallback in case load already fired
  setTimeout(() => loader.classList.add('hidden'), 2000);

  // -----------------------------------------
  // 2. MOBILE NAVIGATION
  // -----------------------------------------
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // -----------------------------------------
  // 3. STARRY NIGHT SKY & FLOATING PARTICLES
  // -----------------------------------------
  const starsCanvas = document.getElementById('starsCanvas');
  const sCtx = starsCanvas.getContext('2d');
  let stars = [];
  let goldDust = [];

  function resizeCanvases() {
    starsCanvas.width = window.innerWidth;
    starsCanvas.height = window.innerHeight;
    fwCanvas.width = window.innerWidth;
    fwCanvas.height = window.innerHeight;
    initStars();
  }

  function initStars() {
    const count = Math.min(140, Math.floor((window.innerWidth * window.innerHeight) / 9000));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * starsCanvas.width,
      y: Math.random() * starsCanvas.height,
      r: Math.random() * 1.6 + 0.3,
      alpha: Math.random(),
      speed: Math.random() * 0.015 + 0.004,
      dir: Math.random() > 0.5 ? 1 : -1
    }));

    const dustCount = window.innerWidth < 768 ? 18 : 34;
    goldDust = Array.from({ length: dustCount }, () => ({
      x: Math.random() * starsCanvas.width,
      y: Math.random() * starsCanvas.height,
      r: Math.random() * 2.2 + 0.6,
      vy: -(Math.random() * 0.35 + 0.12),
      vx: (Math.random() - 0.5) * 0.25,
      alpha: Math.random() * 0.55 + 0.2
    }));
  }

  function animateStars() {
    sCtx.clearRect(0, 0, starsCanvas.width, starsCanvas.height);

    // Twinkling stars
    for (const st of stars) {
      st.alpha += st.speed * st.dir;
      if (st.alpha >= 1) { st.alpha = 1; st.dir = -1; }
      if (st.alpha <= 0.15) { st.alpha = 0.15; st.dir = 1; }
      sCtx.beginPath();
      sCtx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
      sCtx.fillStyle = `rgba(255, 250, 235, ${st.alpha})`;
      sCtx.fill();
    }

    // Floating golden dust
    for (const d of goldDust) {
      d.y += d.vy;
      d.x += d.vx;
      if (d.y < -10) {
        d.y = starsCanvas.height + 10;
        d.x = Math.random() * starsCanvas.width;
      }
      sCtx.beginPath();
      sCtx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      sCtx.fillStyle = `rgba(245, 208, 138, ${d.alpha})`;
      sCtx.fill();
    }

    requestAnimationFrame(animateStars);
  }

  // -----------------------------------------
  // 4. INTERACTIVE FIREWORKS + WEB AUDIO SFX
  // -----------------------------------------
  const fwCanvas = document.getElementById('fireworksCanvas');
  const fCtx = fwCanvas.getContext('2d');
  let particles = [];
  let sfxEnabled = true;
  let audioCtx = null;

  const fireworkColors = [
    '#f5d08a', '#ffe5a3', '#ffffff', '#d4b5ff', '#8eb8ff', '#ffbe76'
  ];

  function playFireworkPop() {
    if (!sfxEnabled) return;
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const duration = 0.28;
      const bufferSize = audioCtx.sampleRate * duration;
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (audioCtx.sampleRate * 0.06));
      }

      const noise = audioCtx.createBufferSource();
      noise.buffer = buffer;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 550;

      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      noise.start();
    } catch {
      // AudioContext blocked or unsupported
    }
  }

  function createBurst(x, y, count = 48) {
    const baseColor = fireworkColors[Math.floor(Math.random() * fireworkColors.length)];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
      const speed = Math.random() * 4.5 + 1.2;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: Math.random() * 0.015 + 0.01,
        color: Math.random() > 0.3 ? baseColor : '#ffffff',
        size: Math.random() * 2.2 + 1
      });
    }
    playFireworkPop();
  }

  function animateFireworks() {
    fCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.045; // gentle gravity
      p.vx *= 0.985;
      p.alpha -= p.decay;

      if (p.alpha <= 0) {
        particles.splice(i, 1);
        continue;
      }

      fCtx.beginPath();
      fCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      fCtx.fillStyle = p.color;
      fCtx.globalAlpha = p.alpha;
      fCtx.fill();
    }
    fCtx.globalAlpha = 1;
    requestAnimationFrame(animateFireworks);
  }

  function launchRandomBurst() {
    const x = Math.random() * (fwCanvas.width * 0.8) + fwCanvas.width * 0.1;
    const y = Math.random() * (fwCanvas.height * 0.5) + fwCanvas.height * 0.1;
    createBurst(x, y, window.innerWidth < 768 ? 32 : 52);
  }

  function celebrationVolley(count = 5) {
    for (let i = 0; i < count; i++) {
      setTimeout(launchRandomBurst, i * 320);
    }
  }

  // Click anywhere to launch fireworks (excluding buttons/inputs)
  document.addEventListener('click', (e) => {
    if (e.target.closest('button, a, label, .music-player')) return;
    createBurst(e.clientX, e.clientY, window.innerWidth < 768 ? 30 : 46);
  });

  window.addEventListener('resize', resizeCanvases);
  resizeCanvases();
  animateStars();
  animateFireworks();

  // -----------------------------------------
  // 5. MUSIC PLAYER & CONTROLS (No autoplay)
  // -----------------------------------------
  const bgMusic = document.getElementById('bgMusic');
  const playPauseBtn = document.getElementById('playPauseBtn');
  const playIcon = document.getElementById('playIcon');
  const muteBtn = document.getElementById('muteBtn');
  const muteIcon = document.getElementById('muteIcon');
  const sfxBtn = document.getElementById('sfxBtn');
  const musicUpload = document.getElementById('musicUpload');

  let isPlaying = false;

  function togglePlay() {
    if (isPlaying) {
      bgMusic.pause();
      isPlaying = false;
      playIcon.textContent = '▶';
    } else {
      bgMusic.play().then(() => {
        isPlaying = true;
        playIcon.textContent = '⏸';
      }).catch(() => {
        // No audio file loaded yet
        playIcon.textContent = '▶';
      });
    }
  }

  playPauseBtn.addEventListener('click', togglePlay);

  muteBtn.addEventListener('click', () => {
    bgMusic.muted = !bgMusic.muted;
    muteIcon.textContent = bgMusic.muted ? '🔇' : '🔊';
    muteBtn.classList.toggle('muted', bgMusic.muted);
  });

  sfxBtn.addEventListener('click', () => {
    sfxEnabled = !sfxEnabled;
    sfxBtn.classList.toggle('muted', !sfxEnabled);
  });

  musicUpload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    bgMusic.src = url;
    bgMusic.play().then(() => {
      isPlaying = true;
      playIcon.textContent = '⏸';
    }).catch(() => {});
  });

  // -----------------------------------------
  // 6. ENTER EXPERIENCE & BURST BUTTONS
  // -----------------------------------------
  const enterBtn = document.getElementById('enterBtn');
  const revealSection = document.getElementById('reveal');
  const launchBurstBtn = document.getElementById('launchBurstBtn');

  enterBtn.addEventListener('click', () => {
    revealSection.scrollIntoView({ behavior: 'smooth' });
    celebrationVolley(6);
    if (!isPlaying && bgMusic.currentSrc) {
      bgMusic.play().then(() => {
        isPlaying = true;
        playIcon.textContent = '⏸';
      }).catch(() => {});
    }
  });

  launchBurstBtn.addEventListener('click', () => celebrationVolley(5));

  // -----------------------------------------
  // 7. SCROLL REVEAL & AMBIENT FINALE FIREWORKS
  // -----------------------------------------
  const revealItems = document.querySelectorAll('.reveal-item');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  }, { threshold: 0.16 });

  revealItems.forEach(item => observer.observe(item));

  // Auto fireworks when viewing Reveal or Finale
  let finaleInterval = null;
  const specialObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (!finaleInterval) {
          finaleInterval = setInterval(launchRandomBurst, 1400);
        }
      } else {
        if (finaleInterval) {
          clearInterval(finaleInterval);
          finaleInterval = null;
        }
      }
    });
  }, { threshold: 0.35 });

  specialObserver.observe(document.getElementById('finale'));

  // -----------------------------------------
  // 8. INTERACTIVE WISH GENERATOR (25 WISHES)
  // -----------------------------------------
  const wishes = [
    "In 2027, may you finally step into the version of yourself you've always known you could be.",
    "May this year surprise you with answered prayers, unexpected blessings, and quiet joy.",
    "Here’s to releasing what drained you in 2026 and welcoming what lights your soul in 2027.",
    "May every late night you spent working in silence turn into applause in 2027.",
    "You are closer to your breakthrough than you think. Keep going—2027 is yours!",
    "May your coffee be warm, your heart be light, and your days be filled with genuine laughter.",
    "In 2027, choose courage over comfort whenever your dreams call your name.",
    "May you attract people who celebrate your wins as loudly as you celebrate theirs.",
    "Wishing you a year where peace of mind becomes your greatest luxury.",
    "May your biggest plot twist of 2027 be discovering how deeply loved and capable you are.",
    "Don't shrink yourself to fit old rooms. 2027 is building bigger doors for you.",
    "May every small step you take this year compound into a life you truly love.",
    "Here’s to healthy mornings, restful nights, and zero regrets about being yourself.",
    "May 2027 bring you clarity where there was confusion, and calm where there was chaos.",
    "Believe in your timing. What is meant for you will never miss you in 2027.",
    "May you travel to new places, learn new things, and fall in love with your life again.",
    "In 2027, may you forgive yourself for the days you felt stuck and celebrate every comeback.",
    "Wishing you bold ideas, fearless starts, and unforgettable finishes all year long.",
    "May kindness always find its way back to you tenfold in 2027.",
    "You survived 100% of your hardest days. 2027 is ready for your brightest season.",
    "May this year give you memories so good they become your favorite stories.",
    "Here’s to protecting your energy, honoring your boundaries, and chasing pure happiness.",
    "May your efforts finally align with divine timing in 2027.",
    "Wishing you endless curiosity, unshakable confidence, and a heart full of gratitude.",
    "Make 2027 the year you stopped waiting for 'someday' and made it happen."
  ];

  const generateWishBtn = document.getElementById('generateWishBtn');
  const copyWishBtn = document.getElementById('copyWishBtn');
  const wishOutputText = document.getElementById('wishOutputText');
  const copyFeedback = document.getElementById('copyFeedback');
  let lastIndex = -1;

  generateWishBtn.addEventListener('click', () => {
    let idx;
    do {
      idx = Math.floor(Math.random() * wishes.length);
    } while (idx === lastIndex);
    lastIndex = idx;

    wishOutputText.style.opacity = '0';
    setTimeout(() => {
      wishOutputText.textContent = `"${wishes[idx]}"`;
      wishOutputText.style.opacity = '1';
      copyWishBtn.disabled = false;
      copyFeedback.textContent = '';
    }, 200);

    launchRandomBurst();
  });

  copyWishBtn.addEventListener('click', async () => {
    const textToCopy = `${wishOutputText.textContent} — Happy New Year 2027! (From Dheeraj)`;
    try {
      await navigator.clipboard.writeText(textToCopy);
      copyFeedback.textContent = 'Wish copied to clipboard! Share it with someone ✨';
    } catch {
      copyFeedback.textContent = 'Could not copy automatically—please select and copy the text.';
    }
  });

  // -----------------------------------------
  // 9. REPLAY, SHARE & BACK TO TOP
  // -----------------------------------------
  const replayBtn = document.getElementById('replayBtn');
  const shareBtn = document.getElementById('shareBtn');
  const backToTop = document.getElementById('backToTop');

  replayBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    celebrationVolley(4);
  });

  shareBtn.addEventListener('click', async () => {
    const shareData = {
      title: 'A NEW CHAPTER — 2027 ✨',
      text: 'Dheeraj made an interactive New Year 2027 experience for everyone! Open it here:',
      url: window.location.href
    };
    if (navigator.share) {
      try { await navigator.share(shareData); } catch {}
    } else {
      try {
        await navigator.clipboard.writeText(window.location.href);
        shareBtn.textContent = 'Link Copied! ✓';
        setTimeout(() => { shareBtn.textContent = 'Share With Someone 💌'; }, 2500);
      } catch {}
    }
  });

  window.addEventListener('scroll', () => {
    if (window.scrollY > 450) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});
