import { APP_CONFIG } from './config.js';
import { HIJAIYAH, getPracticeItems, VOWEL_ORDER } from './data/hijaiyah.js';

const root = document.querySelector('#app');
const practiceItems = getPracticeItems();

function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(APP_CONFIG.storageKey) || '{}');
    return {
      learned: Array.isArray(saved.learned) ? saved.learned : [],
      practiceCorrect: Number(saved.practiceCorrect) || 0,
      practiceAttempts: Number(saved.practiceAttempts) || 0
    };
  } catch {
    return { learned: [], practiceCorrect: 0, practiceAttempts: 0 };
  }
}

const state = {
  view: 'home',
  mode: 'combined',
  progress: readProgress(),
  quizQuestion: null,
  quizChoices: [],
  selectedChoice: null,
  answered: false,
  toast: ''
};

function saveProgress() {
  localStorage.setItem(APP_CONFIG.storageKey, JSON.stringify(state.progress));
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function icon(name, size = 21) {
  const paths = {
    home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    'book-open': '<path d="M12 7v14"/><path d="M3 18V5a1 1 0 0 1 1-1h3a5 5 0 0 1 5 5 5 5 0 0 1 5-5h3a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-4a4 4 0 0 0-4 2 4 4 0 0 0-4-2H4a1 1 0 0 1-1-1Z"/>',
    puzzle: '<path d="M19 13h-2a2 2 0 1 0-4 0v2h-2v-2a2 2 0 1 0-4 0v2H5a2 2 0 0 1-2-2v-2h2a2 2 0 1 0 0-4H3V5a2 2 0 0 1 2-2h2v2a2 2 0 1 0 4 0V3h2v2a2 2 0 1 0 4 0V3h2a2 2 0 0 1 2 2v2h-2a2 2 0 1 0 0 4h2v2a2 2 0 0 1-2 2Z"/>',
    chart: '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-4 4"/>',
    volume: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    arrow: '<path d="M7 17 17 7M7 7h10v10"/>',
    star: '<path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    refresh: '<path d="M20 7v5h-5"/><path d="M4 17v-5h5"/><path d="M5.6 9A7 7 0 0 1 18 6l2 6M4 12l2 6a7 7 0 0 0 12.4-3"/>',
    sparkles: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="m19 14 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9z"/><path d="m5 3 .7 1.3L7 5l-1.3.7L5 7l-.7-1.3L3 5l1.3-.7z"/>',
    back: '<path d="m15 18-6-6 6-6"/>',
    heart: '<path d="M20.8 8.7c0 5.2-8.8 10.1-8.8 10.1S3.2 13.9 3.2 8.7A4.7 4.7 0 0 1 12 6.1a4.7 4.7 0 0 1 8.8 2.6Z"/>'
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.star}</svg>`;
}

function modeLabel(mode) {
  return APP_CONFIG.modes.find((item) => item.id === mode)?.label || 'Belajar';
}

function topHeader() {
  const title = state.view === 'home' ? 'Teman Hijaiyah'
    : state.view === 'learn' ? 'Ruang Belajar'
    : state.view === 'practice' ? 'Ayo Berlatih'
    : 'Progres Belajar';
  return `
    <header class="safe-top px-5 pt-4 pb-3 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <div class="w-11 h-11 rounded-2xl bg-orange text-white grid place-items-center shadow-lift rotate-[-4deg]">
          ${icon('book-open', 24)}
        </div>
        <div>
          <div class="text-[10px] uppercase tracking-[.16em] font-extrabold text-[#9A7A57]">TEMAN BELAJAR KECIL</div>
          <div class="text-[17px] leading-tight font-extrabold text-plum">${title}</div>
        </div>
      </div>
      <div class="w-10 h-10 rounded-full bg-[#FFF0DF] grid place-items-center text-xl" aria-hidden="true">🌼</div>
    </header>`;
}

function bottomNavigation() {
  return `
    <nav class="fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-borderWarm nav-shadow safe-bottom" aria-label="Navigasi utama">
      <div class="max-w-[520px] mx-auto px-4 pt-2 grid grid-cols-4">
        ${APP_CONFIG.navigation.map((item) => `
          <button class="bottom-item" data-nav="${item.id}" aria-current="${state.view === item.id ? 'page' : 'false'}">
            <span class="nav-icon">${icon(item.icon, 20)}</span>
            <span>${item.label}</span>
          </button>`).join('')}
      </div>
    </nav>`;
}

function progressSummary() {
  const count = state.progress.learned.length;
  const percent = Math.round((count / HIJAIYAH.length) * 100);
  return `
    <section class="rounded-[24px] bg-white border border-borderWarm p-4 shadow-soft">
      <div class="flex items-center justify-between gap-3 mb-3">
        <div>
          <p class="text-xs text-charcoal font-semibold">Perjalanan hurufku</p>
          <p class="text-[22px] font-extrabold tabular-nums">${count}<span class="text-sm text-charcoal font-semibold"> / ${HIJAIYAH.length} huruf</span></p>
        </div>
        <div class="w-12 h-12 rounded-2xl bg-[#FFF3E3] text-orange grid place-items-center">${icon('star', 25)}</div>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${percent}%"></div></div>
      <p class="text-xs text-charcoal mt-2">${percent === 100 ? 'Hebat! Semua huruf sudah kamu tandai.' : `Terus berlatih, kamu sudah mengenal ${count} huruf.`}</p>
    </section>`;
}

function homePage() {
  const count = state.progress.learned.length;
  return `
    <div class="px-5 pt-2 pb-6 space-y-5 pop-in">
      <section class="relative overflow-hidden rounded-[28px] bg-[#FFF0D9] px-5 pt-5 pb-5">
        <div class="absolute -right-5 -top-7 w-28 h-28 rounded-full bg-[#FACC15]/45"></div>
        <div class="absolute right-16 bottom-[-28px] w-20 h-20 rounded-full bg-[#F7A1A1]/45"></div>
        <div class="relative z-10">
          <span class="inline-flex items-center gap-1.5 rounded-full bg-eyebrow px-3 py-1 text-[10px] font-extrabold tracking-[.12em]">${icon('sparkles', 13)} BELAJAR SAMBIL BERMAIN</span>
          <h1 class="mt-4 text-[29px] leading-[1.12] tracking-[-.04em] font-black">Yuk, kenalan<br/>dengan <span class="inline-block bg-orange text-white px-2.5 py-1 rounded-xl -rotate-2">huruf hijaiyah!</span></h1>
          <p class="mt-3 text-sm leading-relaxed text-charcoal max-w-[260px]">Satu huruf demi satu huruf. Kita belajar pelan-pelan, ya!</p>
          <button class="primary-pill mt-5" data-action="start-learning">Mulai belajar <span class="arrow">↗</span></button>
        </div>
        <div class="absolute right-4 bottom-6 text-[66px] leading-none -rotate-6" aria-hidden="true">📚</div>
      </section>

      ${progressSummary()}

      <section>
        <div class="flex items-end justify-between mb-3">
          <div><p class="text-[11px] font-extrabold uppercase tracking-[.12em] text-[#A17B4E]">MULAI DARI SINI</p><h2 class="text-xl font-extrabold mt-1">Pilih pelajaran</h2></div>
          <button class="text-sm font-bold text-orange" data-nav="learn">Semua materi</button>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <button class="text-left bg-white border border-borderWarm rounded-[20px] p-4 shadow-soft" data-mode="letters" data-nav="learn">
            <span class="w-10 h-10 rounded-2xl bg-[#E4F7FC] text-sky grid place-items-center mb-3">${icon('book-open', 22)}</span>
            <span class="block text-[15px] font-extrabold">Huruf hijaiyah</span><span class="block text-xs text-charcoal mt-1">Kenali 29 bentuk huruf</span>
            <span class="arabic block text-[32px] mt-3 text-plum" dir="rtl">ا ب ت</span>
          </button>
          <button class="text-left bg-white border border-borderWarm rounded-[20px] p-4 shadow-soft" data-mode="combined" data-nav="learn">
            <span class="w-10 h-10 rounded-2xl bg-[#FFF0DF] text-orange grid place-items-center mb-3">${icon('sparkles', 22)}</span>
            <span class="block text-[15px] font-extrabold">Gabungan harakat</span><span class="block text-xs text-charcoal mt-1">Baca bunyi u · i · a</span>
            <span class="block text-[21px] font-extrabold tracking-wide mt-4" dir="ltr">u · i · a</span>
          </button>
        </div>
      </section>

      <section class="rounded-[22px] bg-[#EAF8FC] border border-[#D4EEF6] px-4 py-4 flex items-center gap-3">
        <div class="w-12 h-12 rounded-2xl bg-white grid place-items-center text-2xl shrink-0">🧩</div>
        <div class="min-w-0 flex-1"><p class="font-extrabold text-sm">Sudah siap bermain kuis?</p><p class="text-xs text-charcoal mt-0.5">Tebak bunyi huruf yang kamu lihat.</p></div>
        <button class="w-10 h-10 rounded-full bg-sky text-white grid place-items-center shrink-0" data-nav="practice" aria-label="Mulai latihan">${icon('arrow', 19)}</button>
      </section>
      <p class="text-center text-[11px] text-[#A6A19A] font-medium">Belajar sedikit setiap hari, hebat setiap hari. 💛</p>
    </div>`;
}

function modeTabs() {
  return `<div class="flex flex-wrap gap-2" role="group" aria-label="Pilih materi">${APP_CONFIG.modes.map((mode) => `
    <button class="mode-chip border border-borderWarm rounded-full bg-white px-4 text-xs font-extrabold ${state.mode === mode.id ? 'bg-plumButton text-white border-plumButton' : 'text-charcoal'}" data-mode="${mode.id}" aria-pressed="${state.mode === mode.id}">${mode.label}</button>`).join('')}</div>`;
}

function tileActions(item) {
  const learned = state.progress.learned.includes(item.id);
  return `
    <button class="absolute top-2 right-2 w-8 h-8 rounded-full ${learned ? 'bg-[#E5F6E9] text-[#21814B]' : 'bg-[#F6F3EC] text-[#8C8790]'} grid place-items-center" data-learned="${item.id}" aria-label="${learned ? 'Batalkan tanda sudah bisa' : 'Tandai sudah bisa'}" title="${learned ? 'Sudah bisa' : 'Tandai sudah bisa'}">${icon('check', 16)}</button>`;
}

function renderLetterTiles() {
  return `<div class="grid grid-cols-3 gap-3">${HIJAIYAH.map((item) => {
    const learned = state.progress.learned.includes(item.id);
    return `<article class="lesson-tile relative min-h-[142px] rounded-[20px] border border-borderWarm bg-white shadow-soft p-3 flex flex-col items-center justify-center ${learned ? 'is-learned' : ''}">
      ${tileActions(item)}
      <span class="arabic text-[42px] text-plum mt-2" dir="rtl">${item.letter}</span>
      <span class="text-sm font-extrabold mt-1">${item.name}</span>
      <span class="text-[10px] text-[#9A9390] mt-0.5">Huruf ${item.order}</span>
      <button class="mt-2 text-[11px] font-bold text-sky inline-flex items-center gap-1" data-speak="${item.letter}" aria-label="Dengarkan ${item.name}">${icon('volume', 14)} Dengarkan</button>
    </article>`;
  }).join('')}</div>`;
}

function renderVowelTiles() {
  return `<div class="grid grid-cols-3 gap-3">${HIJAIYAH.map((item) => {
    const learned = state.progress.learned.includes(item.id);
    const form = item.forms[state.mode];
    const vowelTitle = modeLabel(state.mode);
    return `<article class="lesson-tile relative min-h-[154px] rounded-[20px] border border-borderWarm bg-white shadow-soft p-3 flex flex-col items-center justify-center ${learned ? 'is-learned' : ''}">
      ${tileActions(item)}
      <span class="arabic text-[39px] text-plum mt-2" dir="rtl">${form.arabic}</span>
      <span class="text-[17px] font-extrabold mt-1" dir="ltr">${form.latin}</span>
      <span class="text-[10px] text-[#9A9390] mt-0.5">${item.name} · ${vowelTitle}</span>
      <button class="mt-2 text-[11px] font-bold text-sky inline-flex items-center gap-1" data-speak="${form.arabic}" aria-label="Dengarkan ${form.latin}">${icon('volume', 14)} Dengarkan</button>
    </article>`;
  }).join('')}</div>`;
}

function renderCombinedTiles() {
  return `<div class="space-y-2.5">${HIJAIYAH.map((item) => {
    const learned = state.progress.learned.includes(item.id);
    return `<article class="lesson-tile relative rounded-[19px] border border-borderWarm bg-white shadow-soft p-3 ${learned ? 'is-learned' : ''}">
      <div class="flex items-center gap-3">
        <div class="w-[45px] shrink-0 text-center">
          <span class="arabic block text-[35px] leading-tight" dir="rtl">${item.letter}</span>
          <span class="block text-[10px] font-bold text-charcoal mt-0.5">${item.name}</span>
        </div>
        <div class="grid grid-cols-3 gap-2 flex-1 min-w-0" dir="ltr">
          ${VOWEL_ORDER.map((vowel) => {
            const form = item.forms[vowel];
            const tone = vowel === 'dammah' ? 'bg-[#FFF4E5]' : vowel === 'kasrah' ? 'bg-[#EAF8FC]' : 'bg-[#FFF0F0]';
            return `<button class="rounded-[14px] ${tone} min-h-[70px] flex flex-col items-center justify-center" data-speak="${form.arabic}" aria-label="Dengarkan ${form.latin}">
              <span class="arabic text-[29px] leading-tight" dir="rtl">${form.arabic}</span>
              <span class="text-[12px] font-extrabold text-plum mt-0.5">${form.latin}</span>
            </button>`;
          }).join('')}
        </div>
        <button class="w-8 h-8 rounded-full shrink-0 ${learned ? 'bg-[#E5F6E9] text-[#21814B]' : 'bg-[#F6F3EC] text-[#8C8790]'} grid place-items-center" data-learned="${item.id}" aria-label="${learned ? 'Batalkan tanda sudah bisa' : 'Tandai sudah bisa'}">${icon('check', 16)}</button>
      </div>
    </article>`;
  }).join('')}</div>`;
}

function learnPage() {
  const description = {
    letters: 'Lihat bentuknya, sebutkan nama hurufnya, lalu dengarkan.',
    fathah: 'Fathah berbunyi pendek “a”. Contoh: بَ dibaca ba.',
    kasrah: 'Kasrah berbunyi pendek “i”. Contoh: بِ dibaca bi.',
    dammah: 'Dhammah berbunyi pendek “u”. Contoh: بُ dibaca bu.',
    combined: 'Urutan dibaca dari kiri ke kanan: u · i · a.'
  }[state.mode];
  const content = state.mode === 'letters' ? renderLetterTiles()
    : state.mode === 'combined' ? renderCombinedTiles()
    : renderVowelTiles();
  return `
    <div class="px-5 pt-2 pb-7 space-y-4 pop-in">
      <section>
        <span class="inline-block rounded-full bg-eyebrow px-3 py-1 text-[10px] font-extrabold tracking-[.12em]">MATERI DASAR</span>
        <h1 class="text-[27px] leading-tight font-black mt-2">Ayo belajar <span class="text-orange">hijaiyah</span></h1>
        <p class="text-sm text-charcoal mt-1 leading-relaxed">${description}</p>
      </section>
      ${modeTabs()}
      <div class="flex items-center justify-between gap-3 pt-1">
        <div><h2 class="font-extrabold text-[17px]">${modeLabel(state.mode)}</h2><p class="text-xs text-charcoal">${state.mode === 'combined' ? '29 huruf · 3 bunyi' : '29 huruf hijaiyah'}</p></div>
        <span class="rounded-full bg-[#F1EEE7] px-3 py-1.5 text-[11px] font-bold text-charcoal">${state.mode === 'combined' ? 'u  ·  i  ·  a' : `${HIJAIYAH.length} huruf`}</span>
      </div>
      ${content}
      <div class="rounded-[20px] bg-[#FFF5E8] border border-[#F8E5C8] p-4 flex gap-3">
        <span class="text-2xl" aria-hidden="true">💡</span><div><p class="font-extrabold text-sm">Tips kecil</p><p class="text-xs text-charcoal mt-1 leading-relaxed">Ketuk huruf untuk mendengarkan. Setelah lancar, tekan tanda centang agar huruf masuk ke progres belajarmu.</p></div>
      </div>
    </div>`;
}

function shuffle(values) {
  const result = [...values];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const next = Math.floor(Math.random() * (index + 1));
    [result[index], result[next]] = [result[next], result[index]];
  }
  return result;
}

function newQuestion() {
  state.quizQuestion = practiceItems[Math.floor(Math.random() * practiceItems.length)];
  const distractors = shuffle(practiceItems.filter((item) => item.id !== state.quizQuestion.id)).slice(0, 3);
  state.quizChoices = shuffle([state.quizQuestion, ...distractors]);
  state.selectedChoice = null;
  state.answered = false;
}

function practicePage() {
  if (!state.quizQuestion) newQuestion();
  const q = state.quizQuestion;
  const selectedIsCorrect = state.selectedChoice === q.id;
  return `
    <div class="px-5 pt-2 pb-7 space-y-5 pop-in">
      <section>
        <span class="inline-block rounded-full bg-eyebrow px-3 py-1 text-[10px] font-extrabold tracking-[.12em]">MAIN SAMBIL BELAJAR</span>
        <h1 class="text-[27px] leading-tight font-black mt-2">Tebak bunyinya!</h1>
        <p class="text-sm text-charcoal mt-1">Lihat hurufnya, lalu pilih bunyi yang benar.</p>
      </section>
      <section class="rounded-[26px] bg-white border border-borderWarm shadow-soft p-5 text-center">
        <div class="flex items-center justify-between text-xs font-bold text-charcoal"><span>PERTANYAAN</span><span>${state.progress.practiceAttempts + (state.answered ? 0 : 1)} · latihan</span></div>
        <div class="mt-5 mb-3 min-h-[132px] rounded-[20px] bg-[#FFF7EA] grid place-items-center relative">
          <span class="absolute top-3 left-3 rounded-full bg-white px-3 py-1 text-[10px] font-extrabold text-[#A17B4E]">BACA HURUF INI</span>
          <span class="arabic text-[78px] text-plum" dir="rtl">${q.arabic}</span>
          <button class="absolute right-3 bottom-3 w-10 h-10 rounded-full bg-white text-sky grid place-items-center shadow-soft" data-speak="${q.arabic}" aria-label="Dengarkan huruf">${icon('volume', 20)}</button>
        </div>
        <p class="text-sm font-bold text-charcoal">Bunyi yang tepat adalah ...</p>
        <div class="grid grid-cols-2 gap-3 mt-4">
          ${state.quizChoices.map((choice) => {
            let resultClass = '';
            if (state.answered && choice.id === q.id) resultClass = 'correct';
            else if (state.answered && choice.id === state.selectedChoice) resultClass = 'wrong';
            return `<button class="choice-btn ${resultClass}" data-choice="${choice.id}" ${state.answered ? 'disabled' : ''}>${choice.latin}</button>`;
          }).join('')}
        </div>
        ${state.answered ? `<div class="mt-4 rounded-2xl ${selectedIsCorrect ? 'bg-[#E8F7ED] text-[#17663A]' : 'bg-[#FFF0EF] text-[#9B2C2C]'} p-3 text-left"><p class="font-extrabold text-sm">${selectedIsCorrect ? 'Hebat, jawabanmu benar! 🎉' : 'Belum tepat, yuk coba lagi nanti.'}</p><p class="text-xs mt-1">${q.arabic} dibaca <b>${q.latin}</b>.</p></div><button class="primary-pill w-full mt-4" data-action="next-question">Soal berikutnya <span class="arrow">↗</span></button>` : ''}
      </section>
      <div class="rounded-[20px] bg-[#EAF8FC] p-4 flex items-center gap-3"><span class="text-2xl">🌟</span><p class="text-xs text-charcoal leading-relaxed">Tidak apa-apa kalau belum benar. Dengarkan bunyinya, lalu coba lagi. Kamu pasti bisa!</p></div>
    </div>`;
}

function progressPage() {
  const count = state.progress.learned.length;
  const percent = Math.round((count / HIJAIYAH.length) * 100);
  const accuracy = state.progress.practiceAttempts
    ? Math.round((state.progress.practiceCorrect / state.progress.practiceAttempts) * 100)
    : 0;
  const remaining = HIJAIYAH.filter((item) => !state.progress.learned.includes(item.id));
  return `
    <div class="px-5 pt-2 pb-7 space-y-4 pop-in">
      <section><span class="inline-block rounded-full bg-eyebrow px-3 py-1 text-[10px] font-extrabold tracking-[.12em]">KAMU HEBAT!</span><h1 class="text-[27px] font-black mt-2">Progres belajarku</h1><p class="text-sm text-charcoal mt-1">Setiap huruf yang kamu kenal adalah pencapaian.</p></section>
      <section class="rounded-[26px] bg-[#FFF0D9] p-5 relative overflow-hidden">
        <div class="absolute -right-5 -bottom-8 text-[105px] opacity-20" aria-hidden="true">🏆</div>
        <div class="relative"><p class="text-xs font-extrabold text-[#9A7041]">HURUF YANG SUDAH DIKENAL</p><div class="flex items-baseline gap-2 mt-1"><span class="text-[46px] leading-none font-black">${count}</span><span class="text-sm font-bold text-charcoal">dari ${HIJAIYAH.length} huruf</span></div><div class="progress-track mt-4 bg-white/70"><div class="progress-fill" style="width:${percent}%"></div></div><p class="text-xs font-bold mt-2">${percent}% selesai</p></div>
      </section>
      <div class="grid grid-cols-2 gap-3">
        <div class="rounded-[20px] bg-white border border-borderWarm p-4"><span class="text-xs text-charcoal font-semibold">Jawaban benar</span><p class="text-2xl font-black mt-1">${state.progress.practiceCorrect}</p></div>
        <div class="rounded-[20px] bg-white border border-borderWarm p-4"><span class="text-xs text-charcoal font-semibold">Ketepatan latihan</span><p class="text-2xl font-black mt-1">${accuracy}%</p></div>
      </div>
      <section class="rounded-[22px] bg-white border border-borderWarm p-4">
        <div class="flex items-center justify-between"><h2 class="font-extrabold">Huruf berikutnya</h2><span class="text-xs text-charcoal">${remaining.length} tersisa</span></div>
        ${remaining.length ? `<div class="flex flex-wrap gap-2 mt-3">${remaining.slice(0, 10).map((item) => `<span class="rounded-xl bg-[#F6F3EC] px-3 py-2 flex items-center gap-2"><span class="arabic text-[22px]" dir="rtl">${item.letter}</span><span class="text-xs font-bold">${item.name}</span></span>`).join('')}</div>` : `<p class="text-sm text-[#21814B] font-bold mt-3">Masya Allah, semua huruf sudah kamu kenal! 💛</p>`}
      </section>
      <div class="flex gap-2"><button class="primary-pill flex-1" data-nav="learn">Lanjut belajar <span class="arrow">↗</span></button><button class="secondary-pill" data-action="reset-progress">Ulangi progres</button></div>
    </div>`;
}

function showToast(message) {
  state.toast = message;
  const existing = document.querySelector('#toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.id = 'toast';
  toast.className = 'toast fixed z-50 bottom-24 left-1/2 -translate-x-1/2 bg-plumButton text-white text-xs font-bold px-4 py-3 rounded-full shadow-soft max-w-[90vw]';
  toast.textContent = message;
  document.body.appendChild(toast);
  window.setTimeout(() => toast.remove(), 2100);
}

function speak(text) {
  if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
    showToast('Audio belum didukung oleh browser ini.');
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ar-SA';
  utterance.rate = 0.72;
  utterance.pitch = 1;
  window.speechSynthesis.speak(utterance);
}

function render() {
  let page = homePage();
  if (state.view === 'learn') page = learnPage();
  if (state.view === 'practice') page = practicePage();
  if (state.view === 'progress') page = progressPage();
  root.innerHTML = `<div class="min-h-screen pb-28">${topHeader()}<main>${page}</main></div>${bottomNavigation()}`;
}

function setView(view) {
  state.view = view;
  if (view === 'practice' && !state.quizQuestion) newQuestion();
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

root.addEventListener('click', (event) => {
  const navButton = event.target.closest('[data-nav]');
  if (navButton) {
    const requestedMode = navButton.dataset.mode;
    if (requestedMode) state.mode = requestedMode;
    setView(navButton.dataset.nav);
    return;
  }

  const modeButton = event.target.closest('[data-mode]');
  if (modeButton) {
    state.mode = modeButton.dataset.mode;
    render();
    return;
  }

  const speakButton = event.target.closest('[data-speak]');
  if (speakButton) {
    speak(speakButton.dataset.speak);
    return;
  }

  const learnedButton = event.target.closest('[data-learned]');
  if (learnedButton) {
    const id = learnedButton.dataset.learned;
    const learned = state.progress.learned.includes(id);
    state.progress.learned = learned
      ? state.progress.learned.filter((item) => item !== id)
      : [...state.progress.learned, id];
    saveProgress();
    render();
    showToast(learned ? 'Tanda sudah bisa dibatalkan.' : 'Hebat! Huruf masuk ke progresmu.');
    return;
  }

  const choiceButton = event.target.closest('[data-choice]');
  if (choiceButton && !state.answered) {
    state.selectedChoice = choiceButton.dataset.choice;
    state.answered = true;
    state.progress.practiceAttempts += 1;
    if (state.selectedChoice === state.quizQuestion.id) state.progress.practiceCorrect += 1;
    saveProgress();
    render();
    return;
  }

  const actionButton = event.target.closest('[data-action]');
  if (!actionButton) return;
  const action = actionButton.dataset.action;
  if (action === 'start-learning') {
    state.mode = 'combined';
    setView('learn');
  } else if (action === 'next-question') {
    newQuestion();
    render();
  } else if (action === 'reset-progress') {
    const shouldReset = window.confirm('Yakin ingin mengulang progres belajar dari awal?');
    if (shouldReset) {
      state.progress = { learned: [], practiceCorrect: 0, practiceAttempts: 0 };
      saveProgress();
      render();
      showToast('Progres sudah diulang. Semangat belajar!');
    }
  }
});

render();
