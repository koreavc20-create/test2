/* =============================================
   현동오 여행 포트폴리오 — JavaScript
   Pure Vanilla JS, No External Libraries
============================================= */

'use strict';

// ── Story Data ──
const STORIES = {
  1: {
    tag: '베트남',
    title: '무계획으로 떠난 베트남, 그래서 더 좋았다',
    content: `
      <p>항공권을 끊고 나서야 '베트남이 어디 있더라' 검색했다. 그게 나의 첫 해외여행의 시작이었다.</p>
      <p>친구가 갑자기 베트남 여행 이야기를 꺼냈고, 나는 별 생각 없이 "나도 가볼까?" 했다. 그리고 30분 후, 정말로 항공권이 끊어져 있었다. 숙소도, 일정도, 아무것도 없이.</p>
      <p>하노이 공항에 내렸을 때, 처음으로 '아, 내가 지금 외국에 있구나'를 실감했다. 택시 기사도 영어를 못 했고, 나도 베트남어를 몰랐다. 구글 번역기를 켜고 손짓발짓을 섞어가며 숙소를 찾아갔다.</p>
      <p>구시가지의 골목골목을 걸으며 길을 잃었다. 그런데 이상하게, 무섭지 않았다. 오히려 설레었다. 어느 골목에서 할머니가 파는 쌀국수를 먹었는데, 그게 아직도 가장 맛있는 음식으로 기억된다.</p>
      <p>계획이 없으니 되는 대로였다. 하롱베이를 갔다가 마음에 들어서 하루 더 있었고, 호이안에선 자전거를 빌려 논밭 사이를 달렸다. 무이네 사막에서는 일출을 보려다 낙타 위에서 잠들었다.</p>
      <p>돌아오는 비행기에서 생각했다. 다음엔 어디를 가볼까. 남미? 아프리카? 역시 무계획으로.</p>
    `
  },
  2: {
    tag: '여행 철학',
    title: '왜 나는 계획을 세우지 않는가',
    content: `
      <p>사람들은 묻는다. "언제 가요? 몇 박이에요? 어디 어디 가요?" 나는 대부분 대답하지 못한다.</p>
      <p>계획이 없기 때문이다. 아니, 정확히는 계획을 세우지 않기 때문이다.</p>
      <p>여행을 계획한다는 건 일종의 기대를 만드는 일이다. A 스팟에서 이런 사진을 찍고, B 식당에서 저걸 먹고, C 호텔에서 이런 뷰를 봐야 한다. 그 기대가 충족되면 좋지만, 충족되지 않으면 실망이 된다.</p>
      <p>나는 기대하지 않는다. 그래서 실망도 없다. 대신 모든 것이 발견이 된다.</p>
      <p>우연히 들어간 골목에서 멋진 카페를 발견하는 것. 길을 잃다가 현지인과 친구가 되는 것. 예정에 없던 장소에서 평생 잊지 못할 석양을 보는 것.</p>
      <p>계획된 여행에서도 이런 일들이 일어날 수 있다. 하지만 무계획 여행에선, 이 모든 것이 '당연히 일어나는 일'이 된다.</p>
      <p>나는 앞으로도 계획을 세우지 않을 것 같다. 지구 반대편 남미로, 아프리카 사바나로, 아무 준비 없이 떠나는 날을 기다리고 있다.</p>
    `
  }
};

// ── Helpers ──
const $ = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);

function lockScroll()   { document.body.style.overflow = 'hidden'; }
function unlockScroll() { document.body.style.overflow = ''; }

// ── Loading Screen ──
window.addEventListener('load', () => {
  setTimeout(() => {
    $('loading-screen').classList.add('hidden');
  }, 1100);
});

// ── Navigation ──
const navbar    = $('navbar');
const navLinks  = $('nav-links');
const navToggle = $('nav-toggle');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  $('scroll-top').classList.toggle('show', window.scrollY > 400);
}, { passive: true });

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

$$('.nav-links a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ── Active Nav on Scroll ──
const navSections = $$('section[id], footer[id]');
const navAnchors  = $$('.nav-links a');

const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => {
        a.classList.toggle(
          'active',
          a.getAttribute('href') === '#' + entry.target.id
        );
      });
    }
  });
}, { threshold: 0.4 });

navSections.forEach(s => navObserver.observe(s));

// ── Scroll-to-top ──
$('scroll-top').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── Counter Animation ──
function animateCount(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1600;
  const start = performance.now();

  const tick = now => {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(eased * target);
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

let counted = false;
function tryStartCounters() {
  if (!counted) {
    counted = true;
    $$('.stat-num').forEach(animateCount);
  }
}
// Start after loading animation
setTimeout(tryStartCounters, 1500);

// ── Reveal on Scroll ──
const revealItems = $$('.reveal');

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    // stagger siblings
    const siblings = Array.from(entry.target.parentElement.children)
      .filter(c => c.classList.contains('reveal'));
    const idx = siblings.indexOf(entry.target);
    entry.target.style.transitionDelay = `${idx * 0.08}s`;
    entry.target.classList.add('visible');
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealItems.forEach(el => revealObserver.observe(el));

// ── Progress Bar ──
const progressFill = document.querySelector('.progress-fill');
if (progressFill) {
  const progressObs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      progressFill.style.width = progressFill.dataset.width + '%';
      progressObs.disconnect();
    }
  }, { threshold: 0.5 });
  progressObs.observe(progressFill);
}

// ── Gallery Filter ──
const filterBtns  = $$('.filter-btn');
const galleryItems = $$('.gallery-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    galleryItems.forEach(item => {
      const match = filter === 'all' || item.dataset.country === filter;
      item.style.display = match ? '' : 'none';
    });
  });
});

// ── Lightbox ──
const lightbox = $('lightbox');
const lbImg    = $('lb-img');
const lbTitle  = $('lb-title');
const lbDate   = $('lb-date');

function openLightbox(item) {
  const grad  = item.style.getPropertyValue('--grad');
  const emoji = item.dataset.emoji || '📷';
  lbImg.style.background = grad;
  lbImg.textContent = emoji;
  lbTitle.textContent = item.dataset.title || '';
  lbDate.textContent  = item.dataset.date  || '';
  lightbox.classList.add('open');
  lockScroll();
}

function closeLightbox() {
  lightbox.classList.remove('open');
  unlockScroll();
}

galleryItems.forEach(item => {
  item.addEventListener('click', () => openLightbox(item));
});

$('lb-close').addEventListener('click', closeLightbox);
$('lightbox-bg').addEventListener('click', closeLightbox);

// ── Story Modal ──
const storyModal = $('story-modal');
const smBody     = $('sm-body');

function openStory(id) {
  const data = STORIES[id];
  if (!data) return;
  smBody.innerHTML = `
    <span class="story-tag">${data.tag}</span>
    <h2>${data.title}</h2>
    ${data.content}
  `;
  storyModal.classList.add('open');
  lockScroll();
}

function closeStory() {
  storyModal.classList.remove('open');
  unlockScroll();
}

$$('.story-read-btn').forEach(btn => {
  btn.addEventListener('click', () => openStory(btn.dataset.story));
});

$('sm-close').addEventListener('click', closeStory);
$('sm-bg').addEventListener('click', closeStory);

// ── Global Keyboard Escape ──
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeLightbox();
    closeStory();
    navLinks.classList.remove('open');
  }
});

// ── Map Pin Tooltips ──
const pinData = {
  'pin-vietnam':      { title: '🇻🇳 베트남', desc: '다녀온 곳 ✓' },
  'pin-southamerica': { title: '🌎 남미',    desc: '버킷리스트' },
  'pin-africa':       { title: '🌍 아프리카', desc: '버킷리스트' }
};

Object.entries(pinData).forEach(([id, data]) => {
  const pin = $(id);
  if (!pin) return;
  pin.setAttribute('title', `${data.title} — ${data.desc}`);
  pin.style.cursor = 'pointer';
  pin.addEventListener('click', () => {
    const section = id === 'pin-vietnam'
      ? '#gallery'
      : '#bucket-list';
    document.querySelector(section)?.scrollIntoView({ behavior: 'smooth' });
  });
});

// ── Smooth Hover effect on About Cards ──
// (handled in CSS — no JS needed)

// ── Parallax subtle on Hero ──
const heroBg = document.querySelector('.hero-bg');
if (heroBg) {
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight) {
      heroBg.style.transform = `translateY(${y * 0.25}px)`;
    }
  }, { passive: true });
}

// ── Typing cursor blink for hero tagline (optional polish) ──
// Already handled via CSS animation

console.log('✈ 현동오 여행 웹사이트 로드 완료!');
