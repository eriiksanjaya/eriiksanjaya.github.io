export const APP_CONFIG = {
  name: 'Teman Hijaiyah',
  subtitle: 'Belajar huruf jadi menyenangkan',
  storageKey: 'teman-hijaiyah-progress-v1',
  fontFamilyArabic: 'UthmanicHafs',
  modes: [
    { id: 'letters', label: 'Huruf', hint: 'Kenali bentuk huruf', short: 'Huruf' },
    { id: 'fathah', label: 'Fathah', hint: 'Bunyi a', short: 'َ Fathah' },
    { id: 'kasrah', label: 'Kasrah', hint: 'Bunyi i', short: 'ِ Kasrah' },
    { id: 'dammah', label: 'Dhammah', hint: 'Bunyi u', short: 'ُ Dhammah' },
    { id: 'combined', label: 'Gabungan', hint: 'u · i · a', short: 'u · i · a' }
  ],
  vowels: [
    { id: 'dammah', mark: 'ُ', latin: 'u', label: 'Dhammah' },
    { id: 'kasrah', mark: 'ِ', latin: 'i', label: 'Kasrah' },
    { id: 'fathah', mark: 'َ', latin: 'a', label: 'Fathah' }
  ],
  navigation: [
    { id: 'home', label: 'Beranda', icon: 'home' },
    { id: 'learn', label: 'Belajar', icon: 'book-open' },
    { id: 'practice', label: 'Latihan', icon: 'puzzle' },
    { id: 'progress', label: 'Progres', icon: 'chart' }
  ]
};
