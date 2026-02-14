(function () {
  const btnYes = document.getElementById('btn-yes');
  const btnNo = document.getElementById('btn-no');
  const heartsContainer = document.getElementById('hearts-container');
  const balloonsContainer = document.getElementById('balloons-container');
  const cursorHeartsEl = document.getElementById('cursor-hearts');
  const confettiContainer = document.getElementById('confetti-container');
  const successOverlay = document.getElementById('success-overlay');
  const card = document.querySelector('.card');

  let noClickCount = 0;
  const noScaleSteps = [1, 0.85, 0.7, 0.55, 0.4];
  const yesScaleSteps = [1, 1.15, 1.3, 1.45, 1.6];

  function randomBetween(min, max) {
    return min + Math.random() * (max - min);
  }

  const MAX_HEARTS = 6;
  const MAX_BALLOONS = 4;

  function spawnHeart(opts = {}) {
    if (heartsContainer.children.length >= MAX_HEARTS) return;
    const el = document.createElement('div');
    el.className = 'heart' + (Math.random() > 0.5 ? ' alt' : '') + (opts.drift ? ' drift' : '');
    el.style.left = randomBetween(2, 98) + '%';
    el.style.top = randomBetween(2, 98) + '%';
    el.style.fontSize = (randomBetween(14, 22)) + 'px';
    el.style.animationDelay = randomBetween(0, 2) + 's';
    el.style.animationDuration = (4 + randomBetween(0, 2)) + 's';
    heartsContainer.appendChild(el);
    setTimeout(() => el.remove(), 8000);
  }

  function spawnBalloon(opts = {}) {
    if (balloonsContainer.children.length >= MAX_BALLOONS) return;
    const el = document.createElement('div');
    const colors = ['pink', 'red', 'purple', 'coral'];
    el.className = 'balloon ' + colors[Math.floor(Math.random() * colors.length)] + (opts.drift ? ' drift' : '');
    el.style.left = randomBetween(2, 94) + '%';
    el.style.top = randomBetween(2, 94) + '%';
    el.style.animationDelay = randomBetween(0, 2) + 's';
    el.style.animationDuration = (6 + randomBetween(0, 2)) + 's';
    balloonsContainer.appendChild(el);
    setTimeout(() => el.remove(), 10000);
  }

  function addBurstOfEffects() {
    for (let i = 0; i < 3; i++) spawnHeart({ drift: Math.random() > 0.6 });
    for (let i = 0; i < 2; i++) spawnBalloon({ drift: Math.random() > 0.6 });
  }

  // Cursor-follow hearts (spawn on move, throttled so it doesn't lag)
  let lastCursorHeart = 0;
  document.body.addEventListener('mousemove', function (e) {
    if (Date.now() - lastCursorHeart < 180) return;
    lastCursorHeart = Date.now();
    const heart = document.createElement('span');
    heart.className = 'cursor-heart';
    heart.textContent = Math.random() > 0.5 ? '❤' : '💕';
    heart.style.left = e.clientX + 'px';
    heart.style.top = e.clientY + 'px';
    const dx = (Math.random() - 0.5) * 80;
    const dy = -60 - Math.random() * 40;
    heart.style.setProperty('--dx', dx + 'px');
    heart.style.setProperty('--dy', dy + 'px');
    cursorHeartsEl.appendChild(heart);
    setTimeout(function () { heart.remove(); }, 1200);
  });

  // Confetti burst
  const confettiColors = ['#ff6b9d', '#ff9ec5', '#ffb3c6', '#c9a0dc', '#ff6b6b', '#e86b9a'];
  function burstConfetti(count) {
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      const type = Math.random();
      if (type < 0.3) {
        el.className = 'confetti heart';
        el.textContent = '❤';
        el.style.left = randomBetween(0, 100) + '%';
        el.style.top = '-20px';
        el.style.color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
      } else {
        el.className = 'confetti ' + (type < 0.6 ? 'square' : 'circle');
        el.style.left = randomBetween(0, 100) + '%';
        el.style.top = '-20px';
        el.style.backgroundColor = confettiColors[Math.floor(Math.random() * confettiColors.length)];
      }
      el.style.animationDelay = (i * 0.03) + 's';
      el.style.animationDuration = (2.5 + randomBetween(0, 1.5)) + 's';
      confettiContainer.appendChild(el);
      setTimeout(() => el.remove(), 4000);
    }
  }

  // Initial ambient hearts and balloons (capped for performance)
  for (let i = 0; i < 4; i++) spawnHeart({ drift: i % 2 === 0 });
  for (let i = 0; i < 3; i++) spawnBalloon({ drift: i % 2 === 0 });

  setInterval(function () {
    if (heartsContainer.children.length < MAX_HEARTS) spawnHeart({ drift: Math.random() > 0.5 });
    if (balloonsContainer.children.length < MAX_BALLOONS) spawnBalloon({ drift: Math.random() > 0.5 });
  }, 4500);

  // Card hover: one extra heart only
  card.addEventListener('mouseenter', function () {
    spawnHeart();
  });

  btnNo.addEventListener('click', function () {
    noClickCount++;
    addBurstOfEffects();

    const scaleIndex = Math.min(noClickCount - 1, noScaleSteps.length - 1);
    const newScale = noScaleSteps[scaleIndex];
    const yesScale = yesScaleSteps[Math.min(noClickCount - 1, yesScaleSteps.length - 1)];

    btnNo.style.transform = `scale(${newScale})`;
    btnYes.style.transform = `scale(${yesScale})`;

    // Red "wrong answer" page flash (lasts a bit longer)
    var flash = document.getElementById('wrong-flash');
    flash.classList.add('active');
    setTimeout(function () {
      flash.classList.remove('active');
    }, 1200);
  });

  btnYes.addEventListener('click', function () {
    addBurstOfEffects();
    burstConfetti(28);
    successOverlay.classList.remove('hidden');
  });
})();
