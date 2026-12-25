// Urutan huruf hijaiyah yang digunakan dalam materi dasar (29 bentuk).
// Kolom gabungan sengaja diurutkan dari kiri ke kanan: dhammah (u), kasrah (i), fathah (a).
const rawLetters = [
  ['alif', 'ا', 'Alif', 'alif'],
  ['ba', 'ب', 'Ba', 'ba'],
  ['ta', 'ت', 'Ta', 'ta'],
  ['tsa', 'ث', 'Tsa', 'tsa'],
  ['jim', 'ج', 'Jim', 'ja'],
  ['ha', 'ح', 'Ha', 'ha'],
  ['kha', 'خ', 'Kha', 'kha'],
  ['dal', 'د', 'Dal', 'da'],
  ['dzal', 'ذ', 'Dzal', 'dza'],
  ['ra', 'ر', 'Ra', 'ra'],
  ['zai', 'ز', 'Zai', 'za'],
  ['sin', 'س', 'Sin', 'sa'],
  ['syin', 'ش', 'Syin', 'sya'],
  ['shad', 'ص', 'Shad', 'sha'],
  ['dhad', 'ض', 'Dhad', 'dha'],
  ['tha', 'ط', 'Tha', 'tha'],
  ['zha', 'ظ', 'Zha', 'zha'],
  ['ain', 'ع', '‘Ain', '‘a'],
  ['ghain', 'غ', 'Ghain', 'gha'],
  ['fa', 'ف', 'Fa', 'fa'],
  ['qaf', 'ق', 'Qaf', 'qa'],
  ['kaf', 'ك', 'Kaf', 'ka'],
  ['lam', 'ل', 'Lam', 'la'],
  ['mim', 'م', 'Mim', 'ma'],
  ['nun', 'ن', 'Nun', 'na'],
  ['wau', 'و', 'Wau', 'wa'],
  ['ha-akhir', 'ه', 'Ha', 'ha'],
  ['hamzah', 'ء', 'Hamzah', 'hamzah'],
  ['ya', 'ي', 'Ya', 'ya']
];

const vowelData = {
  dammah: { mark: 'ُ', vowel: 'u' },
  kasrah: { mark: 'ِ', vowel: 'i' },
  fathah: { mark: 'َ', vowel: 'a' }
};

function makeForm(id, letter, mode, latinBase) {
  // Alif berdiri sendiri lazim ditulis dengan pembawa hamzah untuk bunyi vokal pendek.
  if (id === 'alif') {
    const alifForms = { dammah: 'أُ', kasrah: 'إِ', fathah: 'أَ' };
    const alifLatin = { dammah: 'u', kasrah: 'i', fathah: 'a' };
    return { arabic: alifForms[mode], latin: alifLatin[mode], vowel: vowelData[mode].vowel };
  }
  const mark = vowelData[mode].mark;
  const latin = id === 'hamzah' ? vowelData[mode].vowel : `${latinBase.slice(0, -1)}${vowelData[mode].vowel}`;
  return { arabic: `${letter}${mark}`, latin, vowel: vowelData[mode].vowel };
}

export const HIJAIYAH = rawLetters.map(([id, letter, name, latinBase], index) => ({
  id,
  letter,
  name,
  latinBase,
  order: index + 1,
  forms: {
    dammah: makeForm(id, letter, 'dammah', latinBase),
    kasrah: makeForm(id, letter, 'kasrah', latinBase),
    fathah: makeForm(id, letter, 'fathah', latinBase)
  }
}));

export const VOWEL_ORDER = ['dammah', 'kasrah', 'fathah'];

export function getPracticeItems() {
  return HIJAIYAH.flatMap((item) => VOWEL_ORDER.map((vowel) => ({
    id: `${item.id}-${vowel}`,
    letterId: item.id,
    letterName: item.name,
    arabic: item.forms[vowel].arabic,
    latin: item.forms[vowel].latin,
    vowel,
    vowelLabel: vowelData[vowel].vowel
  })));
}
