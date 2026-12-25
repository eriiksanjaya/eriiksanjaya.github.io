(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var e={appName:`Hijaiyah Ceria`,appTagline:`Belajar Huruf Hijaiyah untuk Anak TK`,ageRange:`Usia 4–6 tahun`,storageKey:`hijaiyah_ceria_progress_v1`,audioBasePath:`/assets/audio`,availableAudioMap:{},defaultPracticeLength:8},t=[{id:`hijaiyah`,shortLabel:`Hijaiyah`,title:`Huruf Hijaiyah`,eyebrow:`DASAR`,description:`Kenali bentuk asli 29 huruf hijaiyah tanpa harakat dari Alif hingga Ya.`,icon:`book-open`,sampleArabic:`ا`,accentBg:`bg-[#FFF3E3]`,accentText:`text-[#B45309]`,accentBorder:`border-[#FAD39A]`,harakatKey:`base`,badgeClass:`bg-[#FFF3E3] text-[#9A3412]`,isTriple:!1},{id:`fathah`,shortLabel:`Fathah`,title:`Harakat Fathah`,eyebrow:`GARIS ATAS`,description:`Tanda garis miring di atas huruf. Bunyi dasar vokal "a".`,icon:`sun`,sampleArabic:`بَ`,accentBg:`bg-[#FEF9C3]`,accentText:`text-[#854D0E]`,accentBorder:`border-[#FDE047]`,harakatKey:`fathah`,badgeClass:`bg-[#FEF9C3] text-[#713F12]`,isTriple:!1},{id:`kasrah`,shortLabel:`Kasrah`,title:`Harakat Kasrah`,eyebrow:`GARIS BAWAH`,description:`Tanda garis miring di bawah huruf. Bunyi dasar vokal "i".`,icon:`droplets`,sampleArabic:`بِ`,accentBg:`bg-[#E0F2FE]`,accentText:`text-[#075985]`,accentBorder:`border-[#7DD3FC]`,harakatKey:`kasrah`,badgeClass:`bg-[#E0F2FE] text-[#075985]`,isTriple:!1},{id:`dhammah`,shortLabel:`Dhammah`,title:`Harakat Dhammah`,eyebrow:`BENTUK WAW`,description:`Tanda melengkung di atas huruf. Bunyi dasar vokal "u".`,icon:`cloud`,sampleArabic:`بُ`,accentBg:`bg-[#FFE4E6]`,accentText:`text-[#9F1239]`,accentBorder:`border-[#F7A1A1]`,harakatKey:`dhammah`,badgeClass:`bg-[#FFE4E6] text-[#9F1239]`,isTriple:!1},{id:`tiga-harakat`,shortLabel:`Tiga Harakat`,title:`Kombinasi Tiga Harakat`,eyebrow:`KIRI KE KANAN`,description:`Bandingkan urutan kiri ke kanan: Dhammah, Kasrah, lalu Fathah.`,icon:`columns-3`,sampleArabic:`بُ بِ بَ`,accentBg:`bg-[#F3E8FF]`,accentText:`text-[#2A1E36]`,accentBorder:`border-[#D8B4FE]`,harakatKey:`triple`,badgeClass:`bg-[#F3E8FF] text-[#2A1E36]`,isTriple:!0}],n=[{id:`base-letter`,title:`Kenali Huruf`,description:`Tebak huruf hijaiyah tanpa harakat dari namanya.`,icon:`search`,accentBg:`bg-[#FFF3E3]`,accentText:`text-[#B45309]`},{id:`fathah`,title:`Cari Fathah`,description:`Pilih huruf yang memakai tanda garis di atas (fathah).`,icon:`sun`,accentBg:`bg-[#FEF9C3]`,accentText:`text-[#854D0E]`},{id:`kasrah`,title:`Cari Kasrah`,description:`Pilih huruf yang memakai tanda garis di bawah (kasrah).`,icon:`droplets`,accentBg:`bg-[#E0F2FE]`,accentText:`text-[#075985]`},{id:`dhammah`,title:`Cari Dhammah`,description:`Pilih huruf yang memakai tanda dhammah di atas.`,icon:`cloud`,accentBg:`bg-[#FFE4E6]`,accentText:`text-[#9F1239]`},{id:`compare-three`,title:`Bedakan 3 Harakat`,description:`Bedakan bentuk Dhammah, Kasrah, dan Fathah pada huruf yang sama.`,icon:`layers`,accentBg:`bg-[#F3E8FF]`,accentText:`text-[#2A1E36]`}];function r(e){return t.find(t=>t.id===e)||t[0]}var i={FATHAH:`َ`,KASRAH:`ِ`,DHAMMAH:`ُ`},a={base:{key:`base`,label:`Tanpa Harakat`,shortLabel:`Asli`,description:`Bentuk huruf asli sebelum diberi tanda baca.`,unicode:null},fathah:{key:`fathah`,label:`Fathah`,shortLabel:`Fathah`,description:`Tanda garis miring di atas huruf (U+064E).`,unicode:`U+064E`},kasrah:{key:`kasrah`,label:`Kasrah`,shortLabel:`Kasrah`,description:`Tanda garis miring di bawah huruf (U+0650).`,unicode:`U+0650`},dhammah:{key:`dhammah`,label:`Dhammah`,shortLabel:`Dhammah`,description:`Tanda melengkung kecil di atas huruf (U+064F).`,unicode:`U+064F`}};function o(e,t){if(!e||typeof e!=`string`)return``;switch(t){case`fathah`:return`${e}${i.FATHAH}`;case`kasrah`:return`${e}${i.KASRAH}`;case`dhammah`:return`${e}${i.DHAMMAH}`;default:return e}}function s(e){return[{key:`dhammah`,label:`Dhammah`,position:`kiri`,char:e.dhammah},{key:`kasrah`,label:`Kasrah`,position:`tengah`,char:e.kasrah},{key:`fathah`,label:`Fathah`,position:`kanan`,char:e.fathah}]}function c(e,t){switch(t){case`fathah`:return e.fathah;case`kasrah`:return e.kasrah;case`dhammah`:return e.dhammah;default:return e.char}}var l=[{id:`alif`,order:1,name:`Alif`,char:`ا`,transliteration:null,isSpecialAlif:!0,note:`Alif memiliki aturan khusus dalam membaca bahasa Arab. Kenali bentuk visualnya terlebih dahulu; dalam bacaan sebenarnya, Alif tidak selalu dibaca seperti huruf konsonan Ba atau Ta. Mohon dampingan orang tua atau guru saat mengajarkan pelafalannya.`},{id:`ba`,order:2,name:`Ba`,char:`ب`,transliteration:{fathah:`ba`,kasrah:`bi`,dhammah:`bu`}},{id:`ta`,order:3,name:`Ta`,char:`ت`,transliteration:{fathah:`ta`,kasrah:`ti`,dhammah:`tu`}},{id:`tsa`,order:4,name:`Tsa`,char:`ث`,transliteration:{fathah:`tsa`,kasrah:`tsi`,dhammah:`tsu`}},{id:`jim`,order:5,name:`Jim`,char:`ج`,transliteration:{fathah:`ja`,kasrah:`ji`,dhammah:`ju`}},{id:`ha-kecil`,order:6,name:`Ha`,char:`ح`,transliteration:{fathah:`ha`,kasrah:`hi`,dhammah:`hu`},note:`Ha kecil (ح) dibaca dari tengah tenggorokan dengan hembusan bersih.`},{id:`kha`,order:7,name:`Kha`,char:`خ`,transliteration:{fathah:`kha`,kasrah:`khi`,dhammah:`khu`}},{id:`dal`,order:8,name:`Dal`,char:`د`,transliteration:{fathah:`da`,kasrah:`di`,dhammah:`du`}},{id:`dzal`,order:9,name:`Dzal`,char:`ذ`,transliteration:{fathah:`dza`,kasrah:`dzi`,dhammah:`dzu`}},{id:`ra`,order:10,name:`Ra`,char:`ر`,transliteration:{fathah:`ra`,kasrah:`ri`,dhammah:`ru`}},{id:`zai`,order:11,name:`Zai`,char:`ز`,transliteration:{fathah:`za`,kasrah:`zi`,dhammah:`zu`}},{id:`sin`,order:12,name:`Sin`,char:`س`,transliteration:{fathah:`sa`,kasrah:`si`,dhammah:`su`}},{id:`syin`,order:13,name:`Syin`,char:`ش`,transliteration:{fathah:`sya`,kasrah:`syi`,dhammah:`syu`}},{id:`shad`,order:14,name:`Shad`,char:`ص`,transliteration:{fathah:`sha`,kasrah:`shi`,dhammah:`shu`}},{id:`dhad`,order:15,name:`Dhad`,char:`ض`,transliteration:{fathah:`dha`,kasrah:`dhi`,dhammah:`dhu`}},{id:`tha`,order:16,name:`Tha`,char:`ط`,transliteration:{fathah:`tha`,kasrah:`thi`,dhammah:`thu`}},{id:`zha`,order:17,name:`Zha`,char:`ظ`,transliteration:{fathah:`zha`,kasrah:`zhi`,dhammah:`zhu`}},{id:`ain`,order:18,name:`'Ain`,char:`ع`,transliteration:{fathah:`'a`,kasrah:`'i`,dhammah:`'u`}},{id:`ghain`,order:19,name:`Ghain`,char:`غ`,transliteration:{fathah:`gha`,kasrah:`ghi`,dhammah:`ghu`}},{id:`fa`,order:20,name:`Fa`,char:`ف`,transliteration:{fathah:`fa`,kasrah:`fi`,dhammah:`fu`}},{id:`qaf`,order:21,name:`Qaf`,char:`ق`,transliteration:{fathah:`qa`,kasrah:`qi`,dhammah:`qu`}},{id:`kaf`,order:22,name:`Kaf`,char:`ك`,transliteration:{fathah:`ka`,kasrah:`ki`,dhammah:`ku`}},{id:`lam`,order:23,name:`Lam`,char:`ل`,transliteration:{fathah:`la`,kasrah:`li`,dhammah:`lu`}},{id:`mim`,order:24,name:`Mim`,char:`م`,transliteration:{fathah:`ma`,kasrah:`mi`,dhammah:`mu`}},{id:`nun`,order:25,name:`Nun`,char:`ن`,transliteration:{fathah:`na`,kasrah:`ni`,dhammah:`nu`}},{id:`ha-besar`,order:26,name:`Ha Besar`,char:`ه`,transliteration:{fathah:`ha`,kasrah:`hi`,dhammah:`hu`},note:`Ha besar (ه) berbeda bentuk dan tempat keluar suaranya dari Ha kecil (ح).`},{id:`waw`,order:27,name:`Waw`,char:`و`,transliteration:{fathah:`wa`,kasrah:`wi`,dhammah:`wu`}},{id:`hamzah`,order:28,name:`Hamzah`,char:`ء`,transliteration:{fathah:`a`,kasrah:`i`,dhammah:`u`},note:`Hamzah (ء) adalah huruf yang berdiri sendiri dan membawa bunyi vokal tegas saat berharakat.`},{id:`ya`,order:29,name:`Ya`,char:`ي`,transliteration:{fathah:`ya`,kasrah:`yi`,dhammah:`yu`}}].map(e=>{var t=e.char;let n={base:t,fathah:o(t,`fathah`),kasrah:o(t,`kasrah`),dhammah:o(t,`dhammah`)};return{id:e.id,order:e.order,name:e.name,char:n.base,fathah:n.fathah,kasrah:n.kasrah,dhammah:n.dhammah,isSpecialAlif:!!e.isSpecialAlif,transliteration:e.transliteration||null,note:e.note||null,audioKeys:{base:e.id,fathah:`${e.id}-fathah`,kasrah:`${e.id}-kasrah`,dhammah:`${e.id}-dhammah`}}}),u=l.length;function d(e){return l.find(t=>t.id===e)||l[0]}function f(e,t=Math.random){let n=[...e];for(let e=n.length-1;e>0;--e){let r=Math.floor(t()*(e+1));[n[e],n[r]]=[n[r],n[e]]}return n}function p(e,t,n,r=Math.random){return f(t.filter(t=>t.id!==e.id),r).slice(0,n)}function m(e=`base-letter`,t=8,n=Math.random){let r=l.filter(e=>!e.isSpecialAlif),i=e===`base-letter`?l:r,o=Math.max(1,Math.min(t,i.length));return f(i,n).slice(0,o).map((t,i)=>{let o=`${e}-${t.id}-${i+1}`;if(e===`base-letter`){let r=f([t,...p(t,l,2,n)],n).map(e=>({id:e.id,arabic:e.char,label:e.name,isCorrect:e.id===t.id,dir:`rtl`}));return{id:o,modeId:e,prompt:`Mana huruf ${t.name}?`,hint:`Perhatikan bentuk huruf tanpa harakat.`,targetLetter:t,displayArabic:null,correctOptionId:t.id,options:r,feedbackCorrect:`Hebat! Ini huruf ${t.name}.`,feedbackWrong:`Belum tepat. Huruf ${t.name} adalah yang bertanda ini.`}}if(e===`fathah`||e===`kasrah`||e===`dhammah`){let s=a[e],c=[`fathah`,`kasrah`,`dhammah`].filter(t=>t!==e);if(i%2==0){let r=f([{id:`${t.id}-${e}`,arabic:t[e],label:t.name,isCorrect:!0,dir:`rtl`},...c.map(e=>({id:`${t.id}-${e}`,arabic:t[e],label:t.name,isCorrect:!1,dir:`rtl`}))],n),i=e===`fathah`?`Cari garis miring di atas huruf.`:e===`kasrah`?`Cari garis miring di bawah huruf.`:`Cari tanda melengkung kecil di atas huruf.`;return{id:o,modeId:e,prompt:`Mana huruf ${t.name} dengan ${s.label}?`,hint:i,targetLetter:t,displayArabic:null,correctOptionId:`${t.id}-${e}`,options:r,feedbackCorrect:`Pintar! Itu ${t.name} berharakat ${s.label}.`,feedbackWrong:`Hampir benar. ${s.label} pada ${t.name} adalah tanda ini.`}}let l=f([t,...p(t,r,2,n)],n).map(n=>({id:n.id,arabic:n[e],label:n.name,isCorrect:n.id===t.id,dir:`rtl`}));return{id:o,modeId:e,prompt:`Ketuk huruf ${t.name} berharakat ${s.label}.`,hint:`Semua pilihan memakai tanda ${s.label}.`,targetLetter:t,displayArabic:null,correctOptionId:t.id,options:l,feedbackCorrect:`Benar sekali! Itu ${t.name} dengan ${s.label}.`,feedbackWrong:`Yuk coba ingat bentuk ${t.name}. Jawaban benar ditandai hijau.`}}let c=s(t),u=c[i%c.length],d=c.map(e=>({id:`${t.id}-${e.key}`,arabic:e.char,label:e.label,positionLabel:e.position,isCorrect:e.key===u.key,dir:`ltr`}));return{id:o,modeId:e,prompt:`Pada huruf ${t.name}, mana yang ${u.label}?`,hint:`Urutan dari kiri ke kanan: Dhammah, Kasrah, Fathah.`,targetLetter:t,displayArabic:t.char,showLtrLegend:!0,correctOptionId:`${t.id}-${u.key}`,options:d,feedbackCorrect:`Bagus sekali! Itu tanda ${u.label} pada huruf ${t.name}.`,feedbackWrong:`Yang tepat adalah posisi ${u.position} (${u.label}).`}})}var h=new Map;function g(){return{visitedCategories:[],learnedLetters:{hijaiyah:[],fathah:[],kasrah:[],dhammah:[],"tiga-harakat":[]},practice:{sessionsCompleted:0,totalAnswered:0,totalCorrect:0,completedModes:[]},lastRoute:{page:`home`,categoryId:`hijaiyah`,letterId:`alif`}}}function _(){try{if(typeof window<`u`&&window.localStorage){let e=`__hijaiyah_storage_test__`;return window.localStorage.setItem(e,`1`),window.localStorage.removeItem(e),window.localStorage}}catch{}return{getItem:e=>h.has(e)?h.get(e):null,setItem:(e,t)=>h.set(e,String(t)),removeItem:e=>h.delete(e)}}function v(e){let t=g();if(!e||typeof e!=`object`)return t;let n=Array.isArray(e.visitedCategories)?[...new Set(e.visitedCategories)]:[],r={...t.learnedLetters};if(e.learnedLetters&&typeof e.learnedLetters==`object`)for(let t of Object.keys(r))Array.isArray(e.learnedLetters[t])&&(r[t]=[...new Set(e.learnedLetters[t])]);return{visitedCategories:n,learnedLetters:r,practice:{sessionsCompleted:Number(e.practice?.sessionsCompleted)||0,totalAnswered:Number(e.practice?.totalAnswered)||0,totalCorrect:Number(e.practice?.totalCorrect)||0,completedModes:Array.isArray(e.practice?.completedModes)?[...new Set(e.practice.completedModes)]:[]},lastRoute:e.lastRoute&&typeof e.lastRoute==`object`?{page:String(e.lastRoute.page||`home`),categoryId:String(e.lastRoute.categoryId||`hijaiyah`),letterId:String(e.lastRoute.letterId||`alif`)}:t.lastRoute}}function y(){let t=_();try{let n=t.getItem(e.storageKey);return n?v(JSON.parse(n)):g()}catch{return g()}}function b(t){let n=_(),r=v(t);try{n.setItem(e.storageKey,JSON.stringify(r))}catch{}return r}function x(e){let t=y();return t.visitedCategories.includes(e)?t:(t.visitedCategories.push(e),b(t))}function S(e,t,n){let r=e?.learnedLetters?.[t];return Array.isArray(r)&&r.includes(n)}function C(e,t,n=!0){let r=y();r.learnedLetters[e]||(r.learnedLetters[e]=[]);let i=new Set(r.learnedLetters[e]);return n?i.add(t):i.delete(t),r.learnedLetters[e]=[...i],r.visitedCategories.includes(e)||r.visitedCategories.push(e),b(r)}function w(){return b(g())}function T(e,t=29,n=5){let r=v(e),i=new Set,a={};for(let[e,t]of Object.entries(r.learnedLetters)){a[e]=t.length;for(let e of t)i.add(e)}let o=i.size,s=r.visitedCategories.length,c=t>0?Math.round(o/t*100):0;return{totalUniqueLearned:o,totalLetters:t,percent:Math.min(100,Math.max(0,c)),categoriesVisitedCount:s,totalCategories:n,perCategoryCounts:a,sessionsCompleted:r.practice.sessionsCompleted,totalCorrect:r.practice.totalCorrect,totalAnswered:r.practice.totalAnswered,completedModesCount:r.practice.completedModes.length}}var E={"arrow-left":[[`path`,{d:`m12 19-7-7 7-7`}],[`path`,{d:`M19 12H5`}]],"arrow-right":[[`path`,{d:`M5 12h14`}],[`path`,{d:`m12 5 7 7-7 7`}]],"arrow-up-right":[[`path`,{d:`M7 7h10v10`}],[`path`,{d:`M7 17 17 7`}]],award:[[`path`,{d:`m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526`}],[`circle`,{cx:`12`,cy:`8`,r:`6`}]],"book-open":[[`path`,{d:`M12 5v16`}],[`path`,{d:`M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z`}]],check:[[`path`,{d:`M20 6 9 17l-5-5`}]],"check-circle-2":[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`m16 9-5.5 5.5L8 12`}]],"chevron-left":[[`path`,{d:`m15 18-6-6 6-6`}]],"chevron-right":[[`path`,{d:`m9 18 6-6-6-6`}]],cloud:[[`path`,{d:`M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9`}]],"columns-3":[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`}],[`path`,{d:`M9 3v18`}],[`path`,{d:`M15 3v18`}]],droplets:[[`path`,{d:`M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05`}],[`path`,{d:`M12.56 6.6A11 11 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97`}]],home:[[`path`,{d:`M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8`}],[`path`,{d:`M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z`}]],info:[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M12 16v-4`}],[`path`,{d:`M12 8h.01`}]],layers:[[`path`,{d:`M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z`}],[`path`,{d:`M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12`}],[`path`,{d:`M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17`}]],"rotate-ccw":[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`}],[`path`,{d:`M3 3v5h5`}]],search:[[`path`,{d:`m21 21-4.34-4.34`}],[`circle`,{cx:`11`,cy:`11`,r:`8`}]],sparkles:[[`path`,{d:`M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z`}],[`path`,{d:`M20 2v4`}],[`path`,{d:`M22 4h-4`}],[`circle`,{cx:`4`,cy:`20`,r:`2`}]],sun:[[`circle`,{cx:`12`,cy:`12`,r:`4`}],[`path`,{d:`M12 2v2`}],[`path`,{d:`M12 20v2`}],[`path`,{d:`m4.93 4.93 1.41 1.41`}],[`path`,{d:`m17.66 17.66 1.41 1.41`}],[`path`,{d:`M2 12h2`}],[`path`,{d:`M20 12h2`}],[`path`,{d:`m6.34 17.66-1.41 1.41`}],[`path`,{d:`m19.07 4.93-1.41 1.41`}]],trophy:[[`path`,{d:`M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2`}],[`path`,{d:`M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2`}],[`path`,{d:`M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3`}],[`path`,{d:`M4 22h16`}],[`path`,{d:`M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z`}],[`path`,{d:`M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3`}]],"volume-2":[[`path`,{d:`M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z`}],[`path`,{d:`M16 9a5 5 0 0 1 0 6`}],[`path`,{d:`M19.364 18.364a9 9 0 0 0 0-12.728`}]],"volume-x":[[`path`,{d:`M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z`}],[`path`,{d:`m16.5 14.5 5-5`}],[`path`,{d:`m16.5 9.5 5 5`}]],"x-circle":[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`m15 9-6 6`}],[`path`,{d:`m9 9 6 6`}]]};function D(e,{size:t=20,strokeWidth:n=2,className:r=``}={}){let i=E[e];if(!i)return``;let a=i.map(([e,t])=>`<${e} ${Object.entries(t).map(([e,t])=>`${e}="${String(t)}"`).join(` `)} />`).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${r?` class="${r}"`:``}>${a}</svg>`}function O({page:t,title:n=``,showBack:r=!1,backLabel:i=`Beranda`}={}){return t===`home`?`
      <header class="sticky top-0 z-30 bg-cream/95 backdrop-blur-md border-b border-border-warm/80">
        <div class="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <button
            type="button"
            data-nav="home"
            class="flex items-center gap-2.5 text-plum font-extrabold text-[17px] tracking-tight whitespace-nowrap shrink-0 cursor-pointer"
            aria-label="${e.appName} — Beranda"
          >
            <span class="w-9 h-9 rounded-full bg-orange text-white inline-flex items-center justify-center shadow-[0_3px_10px_-2px_rgba(247,148,29,0.45)] shrink-0">
              <span lang="ar" class="arabic-inline text-[20px] leading-none">ا</span>
            </span>
            <span>${e.appName}</span>
          </button>

          <button
            type="button"
            data-nav="practice"
            class="inline-flex items-center gap-1.5 rounded-full bg-plum-btn text-white text-[13px] font-bold min-h-[40px] px-4 hover:bg-plum-hover active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            ${D(`sparkles`,{size:15})}
            <span>Latihan</span>
          </button>
        </div>
      </header>
    `:`
    <header class="sticky top-0 z-30 bg-cream/95 backdrop-blur-md border-b border-border-warm/80">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
        <button
          type="button"
          data-action="header-back"
          class="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-full bg-surface border border-border-warm text-plum text-[13px] font-bold hover:border-plum active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
          aria-label="Kembali ke ${i}"
        >
          ${D(`arrow-right`,{size:16})}
          <span>${i}</span>
        </button>

        <h1 class="text-[15px] font-extrabold text-plum truncate text-center flex-1">
          ${n}
        </h1>

        <button
          type="button"
          data-nav="home"
          class="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface border border-border-warm text-plum hover:border-plum active:scale-[0.98] transition-all shrink-0 cursor-pointer"
          aria-label="Ke Beranda"
          title="Beranda"
        >
          ${D(`home`,{size:18})}
        </button>
      </div>
    </header>
  `}function k({activeCategoryId:e=null,page:n=`home`}={}){let r=n===`learning`||n===`detail`;return`
    <nav
      aria-label="Navigasi lima kategori belajar"
      class="fixed bottom-0 inset-x-0 z-40 bg-surface/96 backdrop-blur-md border-t border-border-warm shadow-[0_-4px_20px_-4px_rgba(30,27,46,0.08)] bottom-nav-safe"
    >
      <div class="max-w-5xl mx-auto px-1 sm:px-4 h-[64px] grid grid-cols-5 items-center gap-0.5 sm:gap-1">
        ${t.map(t=>{let n=r&&e===t.id;return`
      <button
        type="button"
        data-nav="learning"
        data-category="${t.id}"
        aria-current="${n?`page`:`false`}"
        class="flex flex-col items-center justify-center gap-1 min-h-[54px] px-1 py-1.5 rounded-2xl transition-colors cursor-pointer ${n?`text-plum bg-orange/12`:`text-[#6B6775] hover:text-plum hover:bg-cream`}"
      >
        <span class="relative inline-flex items-center justify-center ${n?`text-orange`:`text-current`}">
          ${D(t.icon,{size:20,strokeWidth:n?2.4:2})}
        </span>
        <span class="text-[9.5px] sm:text-[11px] leading-tight tracking-tight font-${n?`extrabold`:`semibold`} whitespace-nowrap bidi-ltr">
          ${t.shortLabel}
        </span>
      </button>
    `}).join(``)}
      </div>
    </nav>
  `}var A=null,j=null;function M(t){return t&&(e.availableAudioMap||{})[t]||null}function N(){if(A){try{A.pause(),A.currentTime=0}catch{}j=A=null}}function P(e,{onStateChange:t}={}){let n=M(e);if(!n)return t?.(`unavailable`),!1;if(A&&j===e)return N(),t?.(`idle`),!0;N();try{let r=new Audio(n);A=r,j=e,t?.(`playing`),r.addEventListener(`ended`,()=>{A===r&&(j=A=null,t?.(`idle`))}),r.addEventListener(`error`,()=>{A===r&&(j=A=null,t?.(`error`))});let i=r.play();return i&&typeof i.catch==`function`&&i.catch(()=>{A===r&&(j=A=null),t?.(`error`)}),!0}catch{return t?.(`error`),!1}}function F({audioKey:e,label:t=`Putar Audio`,compact:n=!1}={}){return function(e){return!!M(e)}(e)?`
    <div class="inline-flex flex-col items-center gap-1.5" data-audio-wrapper>
      <button
        type="button"
        data-action="play-audio"
        data-audio-key="${e}"
        aria-label="${t}"
        class="inline-flex items-center justify-center gap-2 rounded-full bg-orange text-white ${n?`min-h-[40px] px-4 text-xs`:`min-h-[48px] px-6 text-sm`} font-bold shadow-[0_4px_12px_-2px_rgba(247,148,29,0.35)] hover:bg-[#e38412] active:scale-[0.98] transition-all cursor-pointer"
      >
        ${D(`volume-2`,{size:n?16:18})}
        <span class="whitespace-nowrap" data-audio-label>${t}</span>
      </button>
      <span class="text-[12px] text-charcoal hidden" data-audio-status></span>
    </div>
  `:`
      <div class="inline-flex flex-col items-center gap-1.5" data-audio-wrapper>
        <button
          type="button"
          disabled
          aria-disabled="true"
          data-audio-key="${e||``}"
          class="inline-flex items-center justify-center gap-2 rounded-full border border-border-warm bg-[#F5F2EB] text-[#6E6A78] ${n?`min-h-[40px] px-3.5 text-xs`:`min-h-[46px] px-5 text-sm`} font-semibold cursor-not-allowed opacity-90"
        >
          ${D(`volume-x`,{size:n?16:18})}
          <span class="whitespace-nowrap">Audio belum tersedia</span>
        </button>
        ${n?``:`<p class="text-[12px] text-charcoal/80 text-center max-w-[280px] leading-snug">Rekaman makhraj asli akan ditambahkan pada pembaruan berikutnya.</p>`}
      </div>
    `}function I({learnedCount:e,totalCount:t,label:n=`Huruf dikenali di kategori ini`}={}){let r=t>0?Math.round(e/t*100):0;return`
    <div class="flex items-center gap-3 mt-4">
      <div
        role="progressbar"
        aria-valuenow="${r}"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-label="${n}"
        class="flex-1 h-2.5 rounded-full bg-[#EFEBE2] overflow-hidden"
      >
        <div
          class="h-full rounded-full bg-orange transition-all duration-300"
          style="width: ${r}%;"
        ></div>
      </div>
      <span class="text-[12.5px] font-bold text-plum tabular-nums whitespace-nowrap shrink-0 bidi-ltr">
        ${e} / ${t} dikenali
      </span>
    </div>
  `}function ee({progress:n}){let r=T(n,u,t.length),i=t.map(e=>{let t=r.perCategoryCounts[e.id]||0,i=n.visitedCategories.includes(e.id),a=e.isTriple;return`
      <button
        type="button"
        data-nav="learning"
        data-category="${e.id}"
        class="esl-card-interactive p-4 sm:p-5 text-right flex flex-col justify-between gap-4 min-h-[172px] w-full ${a?`sm:col-span-2 lg:col-span-2`:``}"
      >
        <div class="w-full flex items-start justify-between gap-3">
          <div class="w-12 h-12 rounded-2xl ${e.accentBg} ${e.accentText} border ${e.accentBorder} inline-flex items-center justify-center shrink-0">
            ${D(e.icon,{size:22,strokeWidth:2.2})}
          </div>
          <span
            ${a?`dir="ltr"`:`dir="rtl"`}
            lang="ar"
            class="arabic-glyph ${a?`text-[30px] sm:text-[36px] tracking-wide`:`text-[38px]`} text-plum leading-none"
          >${e.sampleArabic}</span>
        </div>

        <div class="w-full">
          <div class="flex items-center gap-2 text-[11px] font-extrabold tracking-wide text-[#6E6A78] mb-1">
            <span>${e.eyebrow}</span>
            ${i?`<span aria-hidden="true">·</span><span class="text-success-text">Sudah dibuka</span>`:``}
          </div>
          <h3 class="text-[19px] font-extrabold text-plum leading-snug mb-1">
            ${e.title}
          </h3>
          <p class="text-[13.5px] text-charcoal leading-relaxed">
            ${e.description}
          </p>
        </div>

        <div class="w-full flex items-center justify-between gap-2 pt-2 border-t border-border-warm/70 text-[12.5px] font-bold">
          <span class="text-plum tabular-nums bidi-ltr">${t} / ${u} huruf</span>
          <span class="text-orange inline-flex items-center gap-1">
            <span>Buka</span>
            ${D(`chevron-left`,{size:15,strokeWidth:2.5})}
          </span>
        </div>
      </button>
    `}).join(``);return`
    <div class="animate-pop-in space-y-8">
      <!-- Hero Section -->
      <section class="relative overflow-hidden rounded-[26px] bg-surface border border-border-warm shadow-[0_2px_12px_-2px_rgba(30,27,46,0.05)] p-6 sm:p-8 lg:p-10">
        <!-- Dekorasi bentuk organik lembut di belakang konten -->
        <div aria-hidden="true" class="pointer-events-none absolute -top-12 -left-12 w-44 h-44 rounded-full bg-coral-pink/25"></div>
        <div aria-hidden="true" class="pointer-events-none absolute -bottom-16 left-20 w-52 h-52 rounded-full bg-lemon/20"></div>

        <div class="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-7 space-y-4">
            <span class="esl-eyebrow">
              <span>Assalamu'alaikum · ${e.ageRange}</span>
            </span>

            <h1 class="text-[32px] sm:text-[38px] lg:text-[42px] font-extrabold text-plum leading-[1.18] tracking-tight" style="text-wrap: balance;">
              Belajar Huruf
              <span class="esl-highlight mx-1 my-1">Hijaiyah</span>
              Jadi Menyenangkan
            </h1>

            <p class="text-[15px] sm:text-[16px] text-charcoal leading-relaxed max-w-xl">
              Kenali 29 huruf hijaiyah dari Alif hingga Ya, tanda baca fathah, kasrah, dhammah, dan latihan ringan untuk anak TK.
            </p>

            <div class="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                data-nav="learning"
                data-category="hijaiyah"
                class="esl-pill-cta"
              >
                <span>Mulai Belajar</span>
                <span class="esl-pill-badge">
                  ${D(`arrow-up-right`,{size:19,strokeWidth:2.5})}
                </span>
              </button>

              <button
                type="button"
                data-nav="practice"
                class="esl-btn-secondary"
              >
                ${D(`sparkles`,{size:17})}
                <span>Mulai Latihan</span>
              </button>
            </div>
          </div>

          <!-- Pratinjau visual ramah anak -->
          <div class="lg:col-span-5 flex flex-col items-center justify-center relative">
            <div class="relative w-full max-w-[300px] rounded-[24px] bg-cream border border-border-warm p-5 text-center shadow-[0_6px_18px_-6px_rgba(30,27,46,0.08)]">
              <div class="esl-sticker absolute -top-4 -left-3 w-[68px] h-[68px] text-center leading-tight p-1">
                <span class="text-[16px] font-extrabold tabular-nums">29</span>
                <span class="text-[10px] font-bold">Huruf</span>
              </div>

              <span class="text-[11px] font-extrabold tracking-wide text-[#6E6A78] uppercase block mb-1">
                Dimulai dari
              </span>
              <span dir="rtl" lang="ar" class="arabic-glyph-lg text-[88px] text-plum leading-none">
                ا
              </span>
              <p class="text-[18px] font-extrabold text-plum -mt-2">Alif</p>

              <!-- Contoh urutan tiga harakat LTR -->
              <div dir="ltr" class="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-border-warm/80">
                <div class="rounded-xl bg-[#FFF5F6] border border-[#F7C2C7] py-1.5">
                  <span lang="ar" class="arabic-glyph text-[26px] text-plum">بُ</span>
                  <span class="block text-[10px] font-bold text-charcoal -mt-1">Dhammah</span>
                </div>
                <div class="rounded-xl bg-[#F0F9FF] border border-[#BAE6FD] py-1.5">
                  <span lang="ar" class="arabic-glyph text-[26px] text-plum">بِ</span>
                  <span class="block text-[10px] font-bold text-charcoal -mt-1">Kasrah</span>
                </div>
                <div class="rounded-xl bg-[#FEFCE8] border border-[#FDE047] py-1.5">
                  <span lang="ar" class="arabic-glyph text-[26px] text-plum">بَ</span>
                  <span class="block text-[10px] font-bold text-charcoal -mt-1">Fathah</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Ringkasan Progres Belajar -->
      ${function(e){let t=e.totalUniqueLearned===0&&e.sessionsCompleted===0?`Yuk mulai dari huruf Alif dulu. Belajar pelan-pelan bersama ayah atau bunda.`:e.totalUniqueLearned>=e.totalLetters?`MasyaAllah, semua 29 huruf sudah dikenali! Yuk terus berlatih supaya semakin lancar.`:e.totalUniqueLearned>=15?`Keren sekali! Lebih dari separuh huruf hijaiyah sudah berhasil dikenali.`:`Bagus sekali! Sedikit demi sedikit, semua huruf hijaiyah akan terasa mudah.`;return`
    <section aria-labelledby="progress-heading" class="esl-card p-5 sm:p-6">
      <div class="flex items-start justify-between gap-4 mb-4">
        <div class="min-w-0">
          <span class="esl-eyebrow mb-2">
            ${D(`award`,{size:12,strokeWidth:2.5})}
            <span>Progres Belajarmu</span>
          </span>
          <h2 id="progress-heading" class="text-[20px] font-extrabold text-plum leading-snug">
            ${e.totalUniqueLearned} dari ${e.totalLetters} huruf dikenali
          </h2>
        </div>
        <span class="text-[22px] font-extrabold text-orange tabular-nums shrink-0 leading-none pt-1 bidi-ltr">
          ${e.percent}%
        </span>
      </div>

      <div
        role="progressbar"
        aria-valuenow="${e.percent}"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-label="Persentase huruf hijaiyah yang sudah dikenali"
        class="w-full h-3.5 rounded-full bg-[#EFEBE2] overflow-hidden mb-3"
      >
        <div
          class="h-full rounded-full bg-orange transition-all duration-300"
          style="width: ${e.percent}%;"
        ></div>
      </div>

      <p class="text-[13.5px] text-charcoal leading-relaxed mb-4">
        ${t}
      </p>

      <div class="grid grid-cols-3 gap-2 sm:gap-3 pt-3 border-t border-border-warm/80 text-center">
        <div>
          <p class="text-[18px] font-extrabold text-plum tabular-nums leading-tight">
            ${e.categoriesVisitedCount}/${e.totalCategories}
          </p>
          <p class="text-[11.5px] font-semibold text-charcoal mt-0.5">Kategori dibuka</p>
        </div>
        <div class="border-x border-border-warm/80 px-1">
          <p class="text-[18px] font-extrabold text-plum tabular-nums leading-tight">
            ${e.totalUniqueLearned}
          </p>
          <p class="text-[11.5px] font-semibold text-charcoal mt-0.5">Huruf dikenali</p>
        </div>
        <div>
          <p class="text-[18px] font-extrabold text-plum tabular-nums leading-tight">
            ${e.sessionsCompleted}
          </p>
          <p class="text-[11.5px] font-semibold text-charcoal mt-0.5">Sesi latihan</p>
        </div>
      </div>
    </section>
  `}(r)}

      <!-- Pilihan 5 Kategori Belajar -->
      <section aria-labelledby="categories-heading" class="space-y-4">
        <div class="flex items-end justify-between gap-4">
          <div>
            <span class="esl-eyebrow mb-2">5 Kategori Belajar</span>
            <h2 id="categories-heading" class="text-[24px] sm:text-[26px] font-extrabold text-plum leading-tight">
              Pilih materi hari ini
            </h2>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          ${i}
        </div>
      </section>

      <!-- Ajakan Latihan -->
      <section class="rounded-[24px] bg-plum-btn text-white p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 relative overflow-hidden">
        <div aria-hidden="true" class="pointer-events-none absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-orange/20"></div>
        <div class="relative space-y-1.5 max-w-lg">
          <span class="inline-block text-[11px] font-extrabold tracking-wider uppercase text-eyebrow">
            Waktunya Bermain
          </span>
          <h2 class="text-[22px] sm:text-[24px] font-extrabold leading-snug">
            Siap mencoba latihan tebak huruf?
          </h2>
          <p class="text-[14px] text-white/80 leading-relaxed">
            Pilih bentuk huruf, cari tanda fathah, kasrah, dhammah, atau bedakan ketiganya dengan cara yang seru.
          </p>
        </div>

        <button
          type="button"
          data-nav="practice"
          class="relative inline-flex items-center justify-between gap-3 rounded-full bg-orange text-white min-h-[50px] px-6 font-bold text-[15px] shadow-[0_6px_16px_-4px_rgba(247,148,29,0.45)] hover:bg-[#e58514] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Buka Latihan</span>
          ${D(`arrow-left`,{size:18,strokeWidth:2.5})}
        </button>
      </section>

      <!-- Catatan & Reset Progres -->
      <footer class="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 pb-2 text-[12.5px] text-charcoal/85">
        <p>Progres tersimpan otomatis di perangkat ini. Font Arab: Uthmanic Hafs.</p>
        ${r.totalUniqueLearned>0||r.sessionsCompleted>0||r.categoriesVisitedCount>0?`<button
                type="button"
                data-action="reset-progress"
                class="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#991B1B] hover:underline min-h-[40px] px-2 cursor-pointer"
              >
                ${D(`rotate-ccw`,{size:14})}
                <span>Ulangi semua progres</span>
              </button>`:``}
      </footer>
    </div>
  `}function L({letter:e,categoryId:t,learned:n=!1}={}){let r=c(e,t),i=n?`Sudah dikenali`:`Belum ditandai`;return`
    <button
      type="button"
      data-action="open-letter"
      data-category="${t}"
      data-letter="${e.id}"
      aria-label="Huruf ke-${e.order}, ${e.name}. ${i}."
      class="esl-card-interactive relative flex flex-col items-center justify-between p-3 sm:p-4 min-h-[126px] sm:min-h-[144px] text-center focus-visible:outline-orange ${n?`border-success-border bg-[#FAFEFB]`:``}"
    >
      <div class="w-full flex items-center justify-between gap-1 text-[11px] font-bold text-[#6E6A78]">
        <span class="tabular-nums">${e.order}</span>
        ${n?`<span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-success-bg text-success-text" title="Sudah dikenali">
                ${D(`check`,{size:12,strokeWidth:3})}
              </span>`:e.isSpecialAlif?`<span class="text-[10px] font-extrabold text-[#9A3412]">Khusus</span>`:`<span class="w-5 h-5"></span>`}
      </div>

      <span
        dir="rtl"
        lang="ar"
        class="arabic-glyph text-[44px] sm:text-[52px] text-plum leading-none my-0.5"
      >${r}</span>

      <span class="text-[13px] font-bold text-plum leading-tight truncate max-w-full">
        ${e.name}
      </span>
    </button>
  `}function R({letter:e,learned:t=!1}={}){let n=s(e).map(e=>`
        <div class="flex flex-col items-center justify-center rounded-2xl border ${{dhammah:`bg-[#FFF5F6] text-plum border-[#F7C2C7]`,kasrah:`bg-[#F0F9FF] text-plum border-[#BAE6FD]`,fathah:`bg-[#FEFCE8] text-plum border-[#FDE047]`}[e.key]} px-2 py-2 sm:py-3 min-h-[84px] sm:min-h-[98px]">
          <span
            lang="ar"
            class="arabic-glyph text-[34px] sm:text-[42px] text-plum"
          >${e.char}</span>
          <span class="text-[10.5px] sm:text-[11px] font-bold text-charcoal -mt-1">
            ${e.label}
          </span>
        </div>
      `).join(``);return`
    <button
      type="button"
      data-action="open-letter"
      data-category="tiga-harakat"
      data-letter="${e.id}"
      aria-label="Kombinasi tiga harakat huruf ${e.name}, urutan kiri ke kanan: Dhammah, Kasrah, Fathah."
      class="esl-card-interactive w-full p-3.5 sm:p-4 text-right ${t?`border-success-border bg-[#FAFEFB]`:``}"
    >
      <div class="flex items-center justify-between gap-2 mb-3">
        <div class="flex items-center gap-2 min-w-0">
          <span class="w-7 h-7 rounded-full bg-cream border border-border-warm inline-flex items-center justify-center text-[12px] font-extrabold text-plum tabular-nums shrink-0">
            ${e.order}
          </span>
          <span class="text-[15px] font-extrabold text-plum truncate">
            ${e.name}
          </span>
          ${e.isSpecialAlif?`<span class="text-[11px] font-bold text-[#9A3412] shrink-0 bidi-ltr">· Pengenalan visual</span>`:``}
        </div>
        ${t?`<span class="inline-flex items-center gap-1 rounded-full bg-success-bg text-success-text text-[11px] font-bold px-2.5 py-1 shrink-0">
                ${D(`check`,{size:12,strokeWidth:3})}
                <span>Dikenali</span>
              </span>`:`<span class="text-[12px] font-bold text-orange inline-flex items-center gap-0.5 shrink-0">
                <span>Detail</span>
                ${D(`chevron-left`,{size:15})}
              </span>`}
      </div>

      <!-- Kontainer kombinasi WAJIB LTR: kiri = Dhammah, tengah = Kasrah, kanan = Fathah -->
      <div dir="ltr" data-triple-row="${e.id}" class="grid grid-cols-3 gap-2 sm:gap-3">
        ${n}
      </div>
    </button>
  `}function z({categoryId:e,progress:t}){let n=r(e),i=(t?.learnedLetters?.[n.id]||[]).length,a=n.isTriple,o={hijaiyah:`base-letter`,fathah:`fathah`,kasrah:`kasrah`,dhammah:`dhammah`,"tiga-harakat":`compare-three`},s=l.map(e=>{let r=S(t,n.id,e.id);return a?R({letter:e,learned:r}):L({letter:e,categoryId:n.id,learned:r})}).join(``);return`
    <div class="animate-pop-in space-y-6">
      <!-- Ringkasan Kategori -->
      <section class="esl-card p-5 sm:p-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="space-y-1.5">
            <span class="esl-eyebrow">${n.eyebrow}</span>
            <h2 class="text-[24px] sm:text-[28px] font-extrabold text-plum leading-tight">
              ${n.title}
            </h2>
            <p class="text-[14px] sm:text-[15px] text-charcoal leading-relaxed max-w-xl">
              ${n.description}
            </p>
          </div>

          <button
            type="button"
            data-action="start-practice"
            data-mode="${o[n.id]||`base-letter`}"
            class="esl-btn-secondary whitespace-nowrap shrink-0 self-start sm:self-center"
          >
            ${D(`sparkles`,{size:16})}
            <span>Latihan Bagian Ini</span>
          </button>
        </div>

        ${I({learnedCount:i,totalCount:u})}
      </section>

      ${a?`
            <!-- Panduan arah urutan LTR khusus Kombinasi Tiga Harakat -->
            <section aria-label="Petunjuk urutan kiri ke kanan" class="rounded-[20px] bg-info-bg border border-[#BAE6FD] p-4 sm:p-5 space-y-3">
              <div class="flex items-start gap-2.5 text-info-text">
                ${D(`info`,{size:18,className:`shrink-0 mt-0.5`})}
                <div class="text-[13.5px] leading-relaxed">
                  <p class="font-extrabold">Urutan baca khusus: dari kiri ke kanan (LTR)</p>
                  <p>Perhatikan posisi warna di setiap baris kartu di bawah ini:</p>
                </div>
              </div>

              <div dir="ltr" class="grid grid-cols-3 gap-2 text-center text-[12px] font-extrabold">
                <div class="rounded-xl bg-[#FFF5F6] border border-[#F7C2C7] text-plum py-2 px-1">
                  Kiri: Dhammah
                </div>
                <div class="rounded-xl bg-[#F0F9FF] border border-[#BAE6FD] text-plum py-2 px-1">
                  Tengah: Kasrah
                </div>
                <div class="rounded-xl bg-[#FEFCE8] border border-[#FDE047] text-plum py-2 px-1">
                  Kanan: Fathah
                </div>
              </div>
            </section>
          `:``}

      <!-- Catatan singkat untuk Alif -->
      <section class="rounded-[20px] bg-[#FFF8EB] border border-[#FAD39A] p-4 flex items-start gap-3">
        <span class="w-8 h-8 rounded-full bg-orange/15 text-[#9A3412] inline-flex items-center justify-center shrink-0 mt-0.5">
          ${D(`info`,{size:17})}
        </span>
        <p class="text-[13px] text-[#5C3A12] leading-relaxed">
          <strong class="font-extrabold text-plum">Catatan untuk orang tua & guru:</strong>
          Urutan dimulai dari huruf <strong>Alif (<span class="arabic-inline">ا</span>)</strong> hingga <strong>Ya (<span class="arabic-inline">ي</span>)</strong> termasuk <strong>Hamzah (<span class="arabic-inline">ء</span>)</strong>.
          Alif ditampilkan terlebih dahulu sebagai pengenalan visual; ketuk huruf Alif untuk membaca penjelasannya.
        </p>
      </section>

      <!-- Daftar 29 Huruf -->
      <section aria-label="Daftar 29 huruf ${n.title}">
        <div class="flex items-center justify-between gap-2 mb-3">
          <h3 class="text-[16px] font-extrabold text-plum">
            Ketuk huruf untuk melihat detail
          </h3>
          <span class="text-[12.5px] font-bold text-[#6E6A78] tabular-nums bidi-ltr">
            ${u} huruf
          </span>
        </div>

        ${a?`<div data-letter-grid="tiga-harakat" class="grid grid-cols-1 md:grid-cols-2 gap-3.5">${s}</div>`:`<div data-letter-grid="${n.id}" class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">${s}</div>`}
      </section>
    </div>
  `}function B({categoryId:e,letterId:t,progress:n}){let i=r(e),{position:a,total:o,current:d,prev:f,next:p}=function(e){let t=function(e){let t=l.findIndex(t=>t.id===e);return t>=0?t:0}(e);return{index:t,position:t+1,total:u,current:l[t],prev:t>0?l[t-1]:null,next:t<u-1?l[t+1]:null}}(t),m=S(n,i.id,d.id),h=i.isTriple,g=c(d,i.id),_=i.harakatKey&&i.harakatKey!==`triple`?d.audioKeys[i.harakatKey]:d.audioKeys.base,v=s(d).map(e=>{let t={dhammah:`bg-[#FFF5F6] border-[#F7C2C7]`,kasrah:`bg-[#F0F9FF] border-[#BAE6FD]`,fathah:`bg-[#FEFCE8] border-[#FDE047]`},n=i.id===e.key,r=!d.isSpecialAlif&&d.transliteration?d.transliteration[e.key]:null;return`
        <div class="flex flex-col items-center justify-center rounded-[20px] border-2 ${n?`border-orange shadow-[0_4px_12px_-4px_rgba(247,148,29,0.3)]`:t[e.key]} ${t[e.key]} px-2 py-3 sm:py-4 text-center">
          <span class="text-[10.5px] font-bold text-[#6E6A78] uppercase tracking-wide">
            ${e.position}
          </span>
          <span lang="ar" class="arabic-glyph text-[44px] sm:text-[54px] text-plum leading-none">
            ${e.char}
          </span>
          <span class="text-[13px] font-extrabold text-plum -mt-1">
            ${e.label}
          </span>
          ${r?`<span class="text-[12px] font-semibold text-charcoal mt-0.5">"${r}"</span>`:`<span class="text-[11px] font-semibold text-[#9A3412] mt-0.5">Visual</span>`}
        </div>
      `}).join(``);return`
    <div class="animate-pop-in space-y-5 max-w-2xl mx-auto">
      <!-- Bar Posisi Belajar -->
      <div class="flex items-center justify-between gap-3">
        <span class="esl-eyebrow">${i.title}</span>
        <span class="text-[13px] font-extrabold text-plum tabular-nums bg-surface border border-border-warm rounded-full px-3.5 py-1.5 bidi-ltr">
          ${a} dari ${o}
        </span>
      </div>

      <!-- Kartu Fokus Utama -->
      <section class="esl-card p-6 sm:p-8 text-center relative overflow-hidden">
        <div aria-hidden="true" class="pointer-events-none absolute -top-10 -left-10 w-28 h-28 rounded-full bg-lemon/20"></div>
        <div aria-hidden="true" class="pointer-events-none absolute -bottom-10 -right-10 w-28 h-28 rounded-full bg-coral-pink/20"></div>

        <div class="relative space-y-3">
          ${h?`
                <div class="pt-1 pb-2">
                  <p class="text-[12.5px] font-bold text-[#6E6A78] mb-3">
                    Urutan kiri ke kanan: Dhammah → Kasrah → Fathah
                  </p>
                  <div dir="ltr" data-detail-triple="true" class="grid grid-cols-3 gap-2.5 sm:gap-3.5">
                    ${v}
                  </div>
                </div>
              `:`
                <div class="min-h-[168px] sm:min-h-[196px] flex items-center justify-center">
                  <span
                    dir="rtl"
                    lang="ar"
                    class="arabic-glyph-lg text-[108px] sm:text-[128px] text-plum leading-none"
                  >${g}</span>
                </div>
              `}

          <div class="space-y-1">
            <h2 class="text-[30px] sm:text-[34px] font-extrabold text-plum leading-tight">
              ${d.name}
            </h2>
            ${i.id!==`hijaiyah`&&!h?`<p class="text-[14px] text-charcoal">
                    Bentuk asli tanpa harakat:
                    <span lang="ar" class="arabic-inline text-[26px] text-plum font-normal mx-1">${d.char}</span>
                    ${!d.isSpecialAlif&&d.transliteration?.[i.id]?`· Bunyi: <strong class="text-plum">${d.transliteration[i.id]}</strong>`:``}
                  </p>`:`<p class="text-[14px] text-charcoal">
                    Huruf hijaiyah urutan ke-${d.order}
                  </p>`}
          </div>

          <!-- Tombol Audio (terpisah dari kartu huruf) -->
          <div class="pt-3 flex justify-center">
            ${F({audioKey:_,label:`Dengar ${d.name}`})}
          </div>

          <!-- Tombol Tandai Sudah Dikenali -->
          <div class="pt-2 flex justify-center">
            <button
              type="button"
              data-action="toggle-learned"
              data-category="${i.id}"
              data-letter="${d.id}"
              data-learned="${m?`true`:`false`}"
              class="inline-flex items-center justify-center gap-2 rounded-full min-h-[48px] px-6 text-[14.5px] font-bold transition-all cursor-pointer ${m?`bg-success-bg text-success-text border-2 border-success-border hover:bg-[#d8f1e0]`:`bg-plum-btn text-white hover:bg-plum-hover shadow-[0_6px_16px_-4px_rgba(42,30,54,0.28)]`}"
            >
              ${D(m?`check-circle-2`:`check`,{size:19})}
              <span>${m?`Sudah Dikenali!`:`Tandai Sudah Dikenali`}</span>
            </button>
          </div>
        </div>
      </section>

      ${d.note?`
            <!-- Catatan Pembelajaran Khusus (termasuk penjelasan Alif) -->
            <section class="rounded-[22px] ${d.isSpecialAlif?`bg-[#FFF8EB] border-2 border-[#FAD39A]`:`bg-info-bg border border-[#BAE6FD]`} p-4 sm:p-5 flex items-start gap-3">
              <span class="w-9 h-9 rounded-full ${d.isSpecialAlif?`bg-orange/20 text-[#9A3412]`:`bg-white text-info-text`} inline-flex items-center justify-center shrink-0">
                ${D(`info`,{size:19})}
              </span>
              <div class="space-y-1">
                <h3 class="text-[14px] font-extrabold text-plum">
                  ${d.isSpecialAlif?`Catatan Khusus Huruf Alif`:`Tentang Huruf ${d.name}`}
                </h3>
                <p class="text-[13.5px] text-charcoal leading-relaxed">
                  ${d.note}
                </p>
              </div>
            </section>
          `:``}

      ${h?``:`
            <!-- Perbandingan 3 Harakat (selalu LTR) -->
            <section class="esl-card p-5 space-y-3">
              <div class="flex items-center justify-between gap-2">
                <h3 class="text-[15px] font-extrabold text-plum">
                  Lihat semua bentuk harakat
                </h3>
                <span class="text-[11.5px] font-bold text-[#6E6A78]">Kiri → Kanan</span>
              </div>

              <div dir="ltr" data-detail-triple="true" class="grid grid-cols-3 gap-2.5 sm:gap-3">
                ${v}
              </div>
            </section>
          `}

      <!-- Navigasi Sebelumnya & Berikutnya -->
      <div class="grid grid-cols-2 gap-3 pt-1">
        <button
          type="button"
          data-action="open-letter"
          data-category="${i.id}"
          data-letter="${f?f.id:``}"
          ${f?``:`disabled`}
          class="esl-btn-secondary w-full min-h-[52px]"
        >
          ${D(`chevron-right`,{size:18})}
          <span class="truncate">${f?f.name:`Awal`}</span>
        </button>

        <button
          type="button"
          data-action="open-letter"
          data-category="${i.id}"
          data-letter="${p?p.id:``}"
          ${p?``:`disabled`}
          class="inline-flex items-center justify-center gap-2 rounded-full min-h-[52px] px-4 text-[14px] font-bold transition-all cursor-pointer ${p?`bg-plum-btn text-white hover:bg-plum-hover shadow-[0_6px_16px_-4px_rgba(42,30,54,0.28)]`:`bg-[#EFEBE2] text-[#8E8999] cursor-not-allowed`}"
        >
          <span class="truncate">${p?p.name:`Selesai`}</span>
          ${D(`chevron-left`,{size:18})}
        </button>
      </div>
    </div>
  `}function V({progress:e}){let t=e?.practice?.completedModes||[];return`
    <div class="animate-pop-in space-y-6 max-w-2xl mx-auto">
      <section class="esl-card p-6 sm:p-7 space-y-2">
        <span class="esl-eyebrow">Ayo Berlatih</span>
        <h2 class="text-[26px] sm:text-[30px] font-extrabold text-plum leading-tight">
          Pilih jenis latihanmu
        </h2>
        <p class="text-[14.5px] text-charcoal leading-relaxed">
          Tidak ada nilai yang sulit. Pilih jawaban yang menurutmu paling tepat, lalu lihat hasilnya dengan senang hati.
        </p>
      </section>

      <div class="space-y-3">
        ${n.map(e=>{let n=t.includes(e.id);return`
      <button
        type="button"
        data-action="start-practice"
        data-mode="${e.id}"
        class="esl-card-interactive p-5 text-right flex items-center gap-4 w-full"
      >
        <div class="w-14 h-14 rounded-2xl ${e.accentBg} ${e.accentText} inline-flex items-center justify-center shrink-0">
          ${D(e.icon,{size:24,strokeWidth:2.2})}
        </div>

        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2 mb-0.5">
            <h3 class="text-[17px] font-extrabold text-plum truncate">${e.title}</h3>
            ${n?`<span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-success-bg text-success-text shrink-0" title="Pernah selesai">
                    ${D(`check`,{size:12,strokeWidth:3})}
                  </span>`:``}
          </div>
          <p class="text-[13.5px] text-charcoal leading-snug">${e.description}</p>
        </div>

        <span class="text-orange shrink-0">
          ${D(`chevron-left`,{size:20,strokeWidth:2.5})}
        </span>
      </button>
    `}).join(``)}
      </div>

      ${e?.practice?.sessionsCompleted>0?`
            <div class="rounded-[20px] bg-surface border border-border-warm p-4 flex items-center justify-between gap-3 text-[13.5px]">
              <div class="flex items-center gap-2.5 text-plum font-bold">
                ${D(`trophy`,{size:19,className:`text-orange shrink-0`})}
                <span>Sesi latihan yang sudah dicoba</span>
              </div>
              <span class="font-extrabold text-orange tabular-nums">
                ${e.practice.sessionsCompleted} kali
              </span>
            </div>
          `:``}
    </div>
  `}function H({progress:e,practiceState:t}){return!t||t.phase===`select`?V({progress:e}):t.phase===`summary`?function(e){let{modeId:t,correctCount:r,questions:i}=e,a=n.find(e=>e.id===t)||n[0],o=i.length,s=`Hebat Sekali!`,c=`Kamu sudah menyelesaikan latihan dengan sangat baik.`;return r===o?(s=`Luar Biasa Sempurna!`,c=`Semua jawaban tepat. Ayo terus ulangi supaya makin mahir!`):r<Math.ceil(o/2)&&(s=`Bagus Sudah Mencoba!`,c=`Terus bermain dan mengenal huruf pelan-pelan, pasti segera lancar.`),`
    <div class="animate-pop-in max-w-lg mx-auto">
      <section class="esl-card p-7 sm:p-9 text-center space-y-5 relative overflow-hidden">
        <div aria-hidden="true" class="pointer-events-none absolute -top-10 -left-10 w-32 h-32 rounded-full bg-lemon/25"></div>
        <div aria-hidden="true" class="pointer-events-none absolute -bottom-10 -right-10 w-32 h-32 rounded-full bg-coral-pink/25"></div>

        <div class="relative space-y-4">
          <div class="w-18 h-18 mx-auto rounded-full bg-orange/15 text-orange inline-flex items-center justify-center">
            ${D(`trophy`,{size:36,strokeWidth:2.2})}
          </div>

          <span class="esl-eyebrow">${a.title}</span>

          <h2 class="text-[28px] sm:text-[32px] font-extrabold text-plum leading-tight">
            ${s}
          </h2>

          <p class="text-[15px] text-charcoal leading-relaxed">
            ${c}
          </p>

          <div class="rounded-[20px] bg-cream border border-border-warm p-5 my-2">
            <p class="text-[12.5px] font-bold text-[#6E6A78] uppercase tracking-wide">
              Jawaban Tepat
            </p>
            <p class="text-[38px] font-extrabold text-plum tabular-nums leading-tight mt-1">
              ${r} <span class="text-[20px] font-bold text-charcoal">dari ${o}</span>
            </p>
          </div>

          <div class="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
            <button
              type="button"
              data-action="start-practice"
              data-mode="${t}"
              class="esl-pill-cta justify-center"
            >
              <span>Ulangi Latihan</span>
              <span class="esl-pill-badge">
                ${D(`rotate-ccw`,{size:18,strokeWidth:2.5})}
              </span>
            </button>

            <button
              type="button"
              data-action="exit-practice"
              class="esl-btn-secondary"
            >
              <span>Pilih Mode Lain</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  `}(t):function(e){let{modeId:t,questions:r,currentIndex:i,selectedOptionId:a,isAnswered:o}=e,s=n.find(e=>e.id===t)||n[0],c=r[i],l=r.length,u=Math.round((i+ +!!o)/l*100),d=!!(o?c.options.find(e=>e.id===a):null)?.isCorrect,f=i>=l-1,p=t===`compare-three`,m=c.options.map(e=>{let t=e.id===a,n=`bg-surface border-border-warm hover:border-orange text-plum`,r=``;return o&&(e.isCorrect?(n=`bg-success-bg border-success-border text-success-text`,t&&(r=`animate-answer-correct`)):t&&!e.isCorrect?(n=`bg-error-bg border-error-border text-error-text`,r=`animate-answer-wrong`):n=`bg-[#F6F3EC] border-border-warm text-charcoal/60 opacity-70`),`
        <button
          type="button"
          data-action="answer-quiz"
          data-option-id="${e.id}"
          ${o?`disabled`:``}
          aria-label="Pilihan ${e.label}${e.positionLabel?`, posisi ${e.positionLabel}`:``}"
          class="relative flex flex-col items-center justify-center rounded-[22px] border-2 ${n} ${r} p-3 sm:p-4 min-h-[136px] sm:min-h-[156px] shadow-[0_2px_10px_-2px_rgba(30,27,46,0.05)] transition-all ${o?`cursor-default`:`cursor-pointer active:scale-[0.97]`}"
        >
          ${e.positionLabel?`<span class="text-[11px] font-bold text-[#6E6A78] uppercase tracking-wide mb-0.5">${e.positionLabel}</span>`:``}
          <span
            lang="ar"
            class="arabic-glyph text-[52px] sm:text-[62px] leading-none"
          >${e.arabic}</span>

          ${o&&e.isCorrect?`<span class="mt-1 inline-flex items-center gap-1 text-[11.5px] font-extrabold text-success-text">
                  ${D(`check-circle-2`,{size:14})}
                  <span>Benar</span>
                </span>`:o&&t&&!e.isCorrect?`<span class="mt-1 inline-flex items-center gap-1 text-[11.5px] font-extrabold text-error-text">
                    ${D(`x-circle`,{size:14})}
                    <span>Belum pas</span>
                  </span>`:p?`<span class="mt-1 text-[12px] font-bold text-charcoal/80">${e.label}</span>`:``}
        </button>
      `}).join(``);return`
    <div class="animate-pop-in space-y-5 max-w-2xl mx-auto">
      <!-- Bar Kemajuan Latihan -->
      <div class="flex items-center justify-between gap-3">
        <button
          type="button"
          data-action="exit-practice"
          class="inline-flex items-center gap-1 text-[13px] font-bold text-charcoal hover:text-plum min-h-[40px] px-2 cursor-pointer"
        >
          ${D(`arrow-right`,{size:16})}
          <span>Pilih Mode Lain</span>
        </button>

        <span class="text-[13px] font-extrabold text-plum tabular-nums bg-surface border border-border-warm rounded-full px-3.5 py-1.5 bidi-ltr">
          Soal ${i+1} dari ${l}
        </span>
      </div>

      <div
        role="progressbar"
        aria-valuenow="${u}"
        aria-valuemin="0"
        aria-valuemax="100"
        class="w-full h-3 rounded-full bg-[#EFEBE2] overflow-hidden"
      >
        <div
          class="h-full rounded-full bg-orange transition-all duration-300"
          style="width: ${u}%;"
        ></div>
      </div>

      <!-- Kartu Pertanyaan -->
      <section class="esl-card p-6 sm:p-7 text-center space-y-3">
        <span class="esl-eyebrow">${s.title}</span>
        <h2 class="text-[24px] sm:text-[28px] font-extrabold text-plum leading-snug" style="text-wrap: balance;">
          ${c.prompt}
        </h2>
        <p class="text-[14px] text-charcoal">
          ${c.hint}
        </p>
        ${c.displayArabic?`<div class="pt-1">
                <span lang="ar" class="arabic-glyph text-[52px] text-plum leading-none">${c.displayArabic}</span>
              </div>`:``}
      </section>

      ${c.showLtrLegend?`<div dir="ltr" class="flex items-center justify-center gap-2 text-[12px] font-bold text-info-text bg-info-bg border border-[#BAE6FD] rounded-full py-1.5 px-4">
              <span>Urutan kiri → kanan: Dhammah · Kasrah · Fathah</span>
            </div>`:``}

      <!-- Pilihan Jawaban -->
      <div ${p?`dir="ltr"`:`dir="rtl"`} class="grid grid-cols-3 gap-3">
        ${m}
      </div>

      <!-- Umpan Balik -->
      ${o?`
            <section
              role="status"
              aria-live="polite"
              class="animate-pop-in rounded-[22px] border-2 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${d?`bg-success-bg border-success-border text-success-text`:`bg-warn-bg border-[#FDE047] text-warn-text`}"
            >
              <div class="flex items-start gap-3">
                <span class="shrink-0 mt-0.5">
                  ${D(d?`check-circle-2`:`info`,{size:22})}
                </span>
                <div>
                  <p class="text-[16px] font-extrabold">
                    ${d?`Benar!`:`Ayo coba perhatikan lagi`}
                  </p>
                  <p class="text-[13.5px] leading-relaxed mt-0.5">
                    ${d?c.feedbackCorrect:c.feedbackWrong}
                  </p>
                </div>
              </div>

              <button
                type="button"
                data-action="next-question"
                class="inline-flex items-center justify-center gap-2 rounded-full bg-plum-btn text-white min-h-[48px] px-6 text-[14.5px] font-bold hover:bg-plum-hover active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>${f?`Lihat Hasil`:`Soal Berikutnya`}</span>
                ${D(`arrow-left`,{size:17})}
              </button>
            </section>
          `:``}
    </div>
  `}(t)}var U={page:`home`,categoryId:`hijaiyah`,letterId:`alif`,progress:y(),practice:{phase:`select`,modeId:`base-letter`,questions:[],currentIndex:0,selectedOptionId:null,isAnswered:!1,correctCount:0},showResetDialog:!1,toastMessage:null},W=null;function G(e){U.toastMessage=e,W&&clearTimeout(W),K(),W=setTimeout(()=>{U.toastMessage=null,K()},2400)}function K(){let e=document.getElementById(`app-toast`);if(!U.toastMessage){e?.remove();return}if(e){e.textContent=U.toastMessage;return}let t=document.createElement(`div`);t.id=`app-toast`,t.setAttribute(`role`,`status`),t.setAttribute(`aria-live`,`polite`),t.className=`fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-plum text-white text-[13px] font-bold px-4 py-2.5 rounded-full shadow-[0_8px_20px_-4px_rgba(30,27,46,0.3)] whitespace-nowrap animate-pop-in`,t.textContent=U.toastMessage,document.body.appendChild(t)}function q(){let e=`#home`;if(U.page===`learning`?e=`#learning/${U.categoryId}`:U.page===`detail`?e=`#detail/${U.categoryId}/${U.letterId}`:U.page===`practice`&&(e=`#practice`),window.location.hash!==e)try{window.history.replaceState(null,``,e)}catch{window.location.hash=e}}function J(){let e=(window.location.hash||``).replace(/^#/,``);if(!e||e===`home`){U.page=`home`;return}let t=e.split(`/`).filter(Boolean);if(t[0]===`learning`&&t[1]){let e=r(t[1]);U.page=`learning`,U.categoryId=e.id,U.progress=x(e.id)}else if(t[0]===`detail`&&t[1]&&t[2]){let e=r(t[1]),n=d(t[2]);U.page=`detail`,U.categoryId=e.id,U.letterId=n.id,U.progress=x(e.id)}else U.page=t[0]===`practice`?`practice`:`home`}function Y(e,t={}){if(N(),e===`home`)U.page=`home`;else if(e===`learning`){let e=r(t.categoryId||U.categoryId);U.page=`learning`,U.categoryId=e.id,U.progress=x(e.id)}else if(e===`detail`){let e=r(t.categoryId||U.categoryId),n=d(t.letterId||U.letterId);U.page=`detail`,U.categoryId=e.id,U.letterId=n.id,U.progress=x(e.id)}else if(e===`practice`){if(U.page=`practice`,t.modeId){X(t.modeId);return}t.resetToSelect!==!1&&(U.practice.phase=`select`)}U.progress.lastRoute={page:U.page,categoryId:U.categoryId,letterId:U.letterId},b(U.progress),q(),$(),window.scrollTo({top:0,behavior:`auto`})}function X(t){N();let n=m(t,e.defaultPracticeLength);U.page=`practice`,U.practice={phase:`active`,modeId:t,questions:n,currentIndex:0,selectedOptionId:null,isAnswered:!1,correctCount:0},q(),$(),window.scrollTo({top:0,behavior:`auto`})}function Z(e){let{practice:t}=U;if(t.phase!==`active`||t.isAnswered)return;let n=t.questions[t.currentIndex]?.options?.find(t=>t.id===e);n&&(t.selectedOptionId=e,t.isAnswered=!0,n.isCorrect&&(t.correctCount+=1),$())}function Q(){let{practice:e}=U;e.phase===`active`&&(e.currentIndex>=e.questions.length-1?(e.phase=`summary`,U.progress=function(e,t,n){let r=y();return r.practice.sessionsCompleted+=1,r.practice.totalAnswered+=Math.max(0,Number(n)||0),r.practice.totalCorrect+=Math.max(0,Number(t)||0),e&&!r.practice.completedModes.includes(e)&&r.practice.completedModes.push(e),b(r)}(e.modeId,e.correctCount,e.questions.length)):(e.currentIndex+=1,e.selectedOptionId=null,e.isAnswered=!1),$(),window.scrollTo({top:0,behavior:`auto`}))}function $(){let t=document.getElementById(`app`);if(!t)return;let n=U.page===`home`?{page:`home`,title:e.appName}:U.page===`learning`?{page:`learning`,title:r(U.categoryId).title,showBack:!0,backLabel:`Beranda`}:U.page===`detail`?{page:`detail`,title:r(U.categoryId).shortLabel,showBack:!0,backLabel:`Daftar`}:{page:`practice`,title:`Latihan Interaktif`,showBack:!0,backLabel:`Beranda`},i=``;U.page===`home`?i=ee({progress:U.progress}):U.page===`learning`?i=z({categoryId:U.categoryId,progress:U.progress}):U.page===`detail`?i=B({categoryId:U.categoryId,letterId:U.letterId,progress:U.progress}):U.page===`practice`&&(i=H({progress:U.progress,practiceState:U.practice})),t.innerHTML=`
    <div class="min-h-screen flex flex-col bg-cream">
      ${O(n)}

      <main id="main-content" class="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 pt-5 sm:pt-7 pb-bottom-nav">
        ${i}
      </main>

      ${k({activeCategoryId:U.categoryId,page:U.page})}

      ${U.showResetDialog?`
    <div
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-plum/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reset-dialog-title"
    >
      <div class="w-full max-w-sm rounded-[26px] bg-surface border border-border-warm p-6 shadow-xl text-center space-y-4 animate-pop-in">
        <div class="w-12 h-12 mx-auto rounded-full bg-error-bg text-error-text inline-flex items-center justify-center">
          ${D(`rotate-ccw`,{size:22})}
        </div>
        <h2 id="reset-dialog-title" class="text-[20px] font-extrabold text-plum">
          Ulangi semua progres?
        </h2>
        <p class="text-[14px] text-charcoal leading-relaxed">
          Daftar huruf yang sudah ditandai dikenali dan riwayat latihan di perangkat ini akan kembali kosong.
        </p>
        <div class="grid grid-cols-2 gap-3 pt-2">
          <button
            type="button"
            data-action="cancel-reset"
            class="esl-btn-secondary w-full"
          >
            Batal
          </button>
          <button
            type="button"
            data-action="confirm-reset"
            class="inline-flex items-center justify-center rounded-full bg-[#B91C1C] text-white min-h-[46px] px-4 text-[14px] font-bold hover:bg-[#991B1B] active:scale-[0.98] transition-all cursor-pointer"
          >
            Ya, Ulangi
          </button>
        </div>
      </div>
    </div>
  `:``}
    </div>
  `,function(e){e&&e.querySelectorAll(`[data-action="play-audio"]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.getAttribute(`data-audio-key`),n=e.closest(`[data-audio-wrapper]`),r=e.querySelector(`[data-audio-label]`),i=n?.querySelector(`[data-audio-status]`);P(t,{onStateChange(t){t===`playing`?(r&&(r.textContent=`Sedang Diputar...`),e.setAttribute(`aria-pressed`,`true`),i&&(i.textContent=`Ketuk lagi untuk berhenti.`,i.classList.remove(`hidden`))):t===`error`?(r&&(r.textContent=`Coba Putar Lagi`),e.setAttribute(`aria-pressed`,`false`),i&&(i.textContent=`File audio tidak dapat diputar.`,i.classList.remove(`hidden`))):(r&&(r.textContent=`Putar Audio`),e.setAttribute(`aria-pressed`,`false`),i&&i.classList.add(`hidden`))}})})})}(t)}document.documentElement.setAttribute(`dir`,`rtl`),document.documentElement.setAttribute(`lang`,`id`),J(),document.addEventListener(`click`,function(e){let t=e.target.closest(`[data-nav], [data-action]`);if(!t)return;let n=t.getAttribute(`data-nav`);if(n){e.preventDefault();let r=t.getAttribute(`data-category`);n===`home`?Y(`home`):n===`learning`?Y(`learning`,{categoryId:r}):n===`practice`&&Y(`practice`,{resetToSelect:!0})}else switch(t.getAttribute(`data-action`)){case`header-back`:U.page===`detail`?Y(`learning`,{categoryId:U.categoryId}):Y(`home`);break;case`open-letter`:{let e=t.getAttribute(`data-category`)||U.categoryId,n=t.getAttribute(`data-letter`);n&&Y(`detail`,{categoryId:e,letterId:n});break}case`toggle-learned`:{let e=t.getAttribute(`data-category`)||U.categoryId,n=t.getAttribute(`data-letter`)||U.letterId,r=S(U.progress,e,n);U.progress=C(e,n,!r);let i=d(n);G(r?`Tanda huruf ${i.name} dilepas.`:`Huruf ${i.name} ditandai sudah dikenali!`),$();break}case`start-practice`:X(t.getAttribute(`data-mode`)||`base-letter`);break;case`exit-practice`:U.practice.phase=`select`,$(),window.scrollTo({top:0,behavior:`auto`});break;case`answer-quiz`:Z(t.getAttribute(`data-option-id`));break;case`next-question`:Q();break;case`reset-progress`:U.showResetDialog=!0,$();break;case`cancel-reset`:U.showResetDialog=!1,$();break;case`confirm-reset`:U.progress=w(),U.showResetDialog=!1,G(`Semua progres berhasil diulang.`),$()}}),document.addEventListener(`keydown`,function(e){e.key===`Escape`&&U.showResetDialog&&(U.showResetDialog=!1,$())}),window.addEventListener(`hashchange`,()=>{J(),$()}),$(),document.fonts&&typeof document.fonts.load==`function`&&document.fonts.load(`48px "UthmanicHafs"`).catch(()=>{});