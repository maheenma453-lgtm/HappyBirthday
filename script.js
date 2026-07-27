/* ==========================================================
   BIRTHDAY WEBSITE - MAIN SCRIPT
========================================================== */
 
document.addEventListener('DOMContentLoaded', () => {
 
  /* ---------------------------------------------------
     1) INTRO SEQUENCE: CAKE LOADER -> DOOR OPEN -> SITE
  --------------------------------------------------- */
  const loader   = document.getElementById('loader');
  const doors    = document.getElementById('doors');
  const mainSite = document.getElementById('mainSite');
 
  let introFinished = false;
 
  function revealSiteNow() {
    if (introFinished) return;
    introFinished = true;
    loader.classList.add('hide');
    doors.style.display = 'none';
    mainSite.classList.add('show');
    document.body.style.overflow = 'auto';
    startTypingEffect();
    initJourneySlider();
  }
 
  function startIntroSequence() {
    setTimeout(() => {
      if (introFinished) return;
      loader.classList.add('hide');
      doors.classList.add('active');
      setTimeout(() => {
        if (introFinished) return;
        doors.classList.add('opening');
      }, 150);
      setTimeout(() => {
        revealSiteNow();
      }, 1700);
    }, 2600);
  }
 
  document.body.style.overflow = 'hidden';
  startIntroSequence();
  setTimeout(revealSiteNow, 6000);
 
 
  /* ---------------------------------------------------
     2) TYPING EFFECT
  --------------------------------------------------- */
  const messageText = "Happy Birthday us insaan ko jiske saath meri sabse zyada nok-jhok hoti hai! " +
    "Hum kabhi seedhe tareeqe se baat nahi karte, hamesha ek dusre ko taane maarte hain — " +
    "lekin pata nahi kyun ye silsila phir bhi chal raha hai. Shayad tumhari bardasht zyada hai, " +
    "ya meri zabaan zyada teikhi. Jo bhi wajah ho, tumhe bohot saari khushiyan mubarak hon. " +
    "Wo saari choti choti dreams jo tumne dil mein rakhi hain — chahe wo akela solo trip ho, " +
    "wo bike lena ho, ya jo bhi khwahish ho — sab pooori hon. Jaisi life jeena chahte ho, " +
    "bas waisi hi khul kar jiyo, kisi ki parwah kiye bina. Tumhe wo sab mile jiske tum haqdaar ho — " +
    "chahe aage baat ho ya na ho, dua hamesha yehi rahegi ke tum hamesha khush raho. " +
    "Aur haan — roast band nahi hoga birthday k baad bhi 😏🎉💛";
 
  const typedEl = document.getElementById('typedMessage');
  let typingStarted = false;
 
  function startTypingEffect() {
    if (typingStarted || !typedEl) return;
    typingStarted = true;
    let i = 0;
    function typeChar() {
      if (i < messageText.length) {
        typedEl.textContent += messageText.charAt(i);
        i++;
        setTimeout(typeChar, 28);
      }
    }
    typeChar();
  }
 
 
  /* ---------------------------------------------------
     3) TOP NAVBAR
  --------------------------------------------------- */
  try {
    const topNav   = document.getElementById('topNav');
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
 
    function updateNavbar() {
      if (window.scrollY > 50) topNav.classList.add('scrolled');
      else topNav.classList.remove('scrolled');
 
      let currentId = '';
      sections.forEach(sec => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.4 && rect.bottom >= window.innerHeight * 0.4) {
          currentId = sec.id;
        }
      });
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + currentId);
      });
    }
 
    window.addEventListener('scroll', updateNavbar);
    updateNavbar();
  } catch (err) { console.error('Navbar error:', err); }
 
 
  /* ---------------------------------------------------
     4) HAMBURGER MENU
  --------------------------------------------------- */
  try {
    const hamburger  = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobLinks   = document.querySelectorAll('.mob-link');
 
    hamburger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
    mobLinks.forEach(link => link.addEventListener('click', () => mobileMenu.classList.remove('open')));
  } catch (err) { console.error('Hamburger error:', err); }
 
 
  /* ---------------------------------------------------
     5) JOURNEY SLIDER — story cards, one at a time
  --------------------------------------------------- */
  function initJourneySlider() {
    try {
      const cards    = document.querySelectorAll('.journey-card');
      const dotsWrap = document.getElementById('journeyDots');
      const prevBtn  = document.getElementById('journeyPrev');
      const nextBtn  = document.getElementById('journeyNext');
      let current    = 0;
 
      if (!cards.length || !dotsWrap) return;
 
      // Build dots
      cards.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.classList.add('jdot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goTo(i));
        dotsWrap.appendChild(dot);
      });
 
      function goTo(index) {
        cards[current].classList.remove('active');
        dotsWrap.children[current].classList.remove('active');
        current = index;
        cards[current].classList.add('active');
        dotsWrap.children[current].classList.add('active');
        prevBtn.disabled = current === 0;
        nextBtn.disabled = current === cards.length - 1;
      }
 
      // Show first card
      goTo(0);
 
      prevBtn.addEventListener('click', () => { if (current > 0) goTo(current - 1); });
      nextBtn.addEventListener('click', () => { if (current < cards.length - 1) goTo(current + 1); });
 
      // Swipe support for touch
      let touchStartX = 0;
      const slider = document.getElementById('journeySlider');
      slider.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
      slider.addEventListener('touchend', e => {
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 40) {
          if (diff > 0 && current < cards.length - 1) goTo(current + 1);
          else if (diff < 0 && current > 0) goTo(current - 1);
        }
      });
 
    } catch (err) { console.error('Journey slider error:', err); }
  }
 
 
  /* ---------------------------------------------------
     6) YEAR COUNTER ANIMATION
  --------------------------------------------------- */
  try {
    const counterEl = document.getElementById('yearCounter');
    if (counterEl) {
      const target = parseInt(counterEl.getAttribute('data-target'), 10) || 10;
      const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            let count = 0;
            const duration = 1800;
            const step = duration / target;
            const timer = setInterval(() => {
              count++;
              counterEl.textContent = count;
              if (count >= target) clearInterval(timer);
            }, step);
            counterObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });
      counterObserver.observe(counterEl);
    }
  } catch (err) { console.error('Counter error:', err); }
 
 
  /* ---------------------------------------------------
     7) SCROLL REVEAL ANIMATIONS
  --------------------------------------------------- */
  try {
    const revealTargets = document.querySelectorAll('.reveal, .polaroid, .timeline-item');

    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });
      revealTargets.forEach(el => revealObserver.observe(el));
    } else {
      revealTargets.forEach(el => el.classList.add('in-view'));
    }

    setTimeout(() => {
      revealTargets.forEach(el => el.classList.add('in-view'));
    }, 2500);
  } catch (err) { console.error('Scroll reveal error:', err); }
 
 
  /* ---------------------------------------------------
     8) GLOBAL SPARKLE FIELD
  --------------------------------------------------- */
  try {
    const sparkleField = document.getElementById('sparkleField');
    const SPARKLE_COUNT = 35;
    if (sparkleField) {
      for (let i = 0; i < SPARKLE_COUNT; i++) {
        const s = document.createElement('div');
        s.classList.add('sparkle-particle');
        const size = Math.random() * 3 + 2;
        s.style.width  = size + 'px';
        s.style.height = size + 'px';
        s.style.left   = Math.random() * 100 + 'vw';
        s.style.top    = Math.random() * 100 + 'vh';
        s.style.animationDuration = (Math.random() * 8 + 6) + 's';
        s.style.animationDelay    = (Math.random() * 8) + 's';
        sparkleField.appendChild(s);
      }
    }
  } catch (err) { console.error('Sparkle field error:', err); }
 
 
  /* ---------------------------------------------------
     9) MUSIC PLAYER
  --------------------------------------------------- */
  try {
    const audio         = document.getElementById('mainAudio');
    const playBtn       = document.getElementById('playBtn');
    const playIcon      = document.getElementById('playIcon');
    const prevBtn       = document.getElementById('prevBtn');
    const nextBtn       = document.getElementById('nextBtn');
    const progressFill  = document.getElementById('progressFill');
    const progressThumb = document.getElementById('progressThumb');
    const progressBar   = document.getElementById('progressBar');
    const currentTimeEl = document.getElementById('currentTime');
    const totalTimeEl   = document.getElementById('totalTime');
    const volumeSlider  = document.getElementById('volumeSlider');
    const albumInner    = document.querySelector('.album-inner');
 
    if (audio && playBtn) {
      function formatTime(s) {
        if (isNaN(s)) return '0:00';
        const m = Math.floor(s / 60);
        const sec = Math.floor(s % 60);
        return m + ':' + (sec < 10 ? '0' : '') + sec;
      }
 
      function togglePlay() {
        if (audio.paused) {
          audio.play().catch(() => {});
          playIcon.textContent = '⏸';
          albumInner && albumInner.classList.add('spinning');
        } else {
          audio.pause();
          playIcon.textContent = '▶';
          albumInner && albumInner.classList.remove('spinning');
        }
      }
 
      playBtn.addEventListener('click', togglePlay);
      prevBtn.addEventListener('click', () => { audio.currentTime = 0; if (audio.paused) togglePlay(); });
      nextBtn.addEventListener('click', () => { audio.currentTime = audio.duration || 0; });
 
      audio.addEventListener('timeupdate', () => {
        if (!audio.duration) return;
        const pct = (audio.currentTime / audio.duration) * 100;
        progressFill.style.width  = pct + '%';
        progressThumb.style.left  = pct + '%';
        currentTimeEl.textContent = formatTime(audio.currentTime);
      });
 
      audio.addEventListener('loadedmetadata', () => {
        totalTimeEl.textContent = formatTime(audio.duration);
      });
 
      audio.addEventListener('ended', () => {
        playIcon.textContent = '▶';
        albumInner && albumInner.classList.remove('spinning');
        progressFill.style.width = '0%';
        progressThumb.style.left = '0%';
      });
 
      progressBar.addEventListener('click', (e) => {
        const rect = progressBar.getBoundingClientRect();
        const pct  = (e.clientX - rect.left) / rect.width;
        audio.currentTime = pct * audio.duration;
      });
 
      volumeSlider.addEventListener('input', () => { audio.volume = volumeSlider.value; });
      audio.volume = 0.8;
    }
  } catch (err) { console.error('Music player error:', err); }


  /* ---------------------------------------------------
     10) BROKEN IMAGE FALLBACK
     Agar kisi image ka filename/path galat ho (case
     mismatch, missing file, wrong extension), to broken
     icon dikhne ke bajaye ek soft gold placeholder box
     dikhta hai — layout nahi tootega.
  --------------------------------------------------- */
  try {
    document.querySelectorAll('img').forEach(img => {
      img.addEventListener('error', function handleImgError() {
        this.removeEventListener('error', handleImgError);
        this.style.background = 'linear-gradient(135deg, rgba(212,175,55,0.25), rgba(17,34,64,0.9))';
        this.style.border = '1px dashed rgba(212,175,55,0.6)';
        this.style.minHeight = '80px';
        this.alt = '⚠ image not found: ' + this.getAttribute('src');
        console.warn('Image failed to load:', this.getAttribute('src'));
      });
    });
  } catch (err) { console.error('Image fallback error:', err); }

});