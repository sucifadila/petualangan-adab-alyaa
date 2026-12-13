
/* =========================================
   PETUALANGAN ALYA
   8 MATERI + 13 SOAL KUIS
========================================= */

const $ = (id) => document.getElementById(id);

// =========================================
// ELEMENT HALAMAN
// =========================================

const homeScreen = $('homeScreen');
const materialScreen = $('materialScreen');
const sceneIntro = $('sceneIntro');
const storySection = $('storySection');
const outroScreen = $('outroScreen');
const quizSection = $('quizSection');

const sceneVideo = $('sceneVideo');
const videoFrame = $('videoFrame');
const videoNarration = $('videoNarration');
const welcomeVideo = $('welcomeVideo');

const episodeTitle = $('episodeTitle');
const episodeProgressText = $('episodeProgressText');
const episodeProgressBar = $('episodeProgressBar');

const sceneIntroNumber = $('sceneIntroNumber');
const sceneIntroTitle = $('sceneIntroTitle');
const sceneIntroDescription = $('sceneIntroDescription');

const sceneLabel = $('sceneLabel');
const sceneCounter = $('sceneCounter');
const sceneDescription = $('sceneDescription');

const moralPanel = $('moralPanel');
const moralTitle = $('moralTitle');
const moralMessage = $('moralMessage');

const videoSeek = $('videoSeek');
const currentTimeLabel = $('currentTimeLabel');
const durationLabel = $('durationLabel');

const fullscreenButton = $('fullscreenButton');
const fullscreenExitButton = $('fullscreenExitButton');


// =========================================
// DATA 8 MATERI
// =========================================

const episodes = {
  1: {
    topic: 'Adab terhadap Orang Tua',
    videoLabel: 'ADAB 1 — MENGHORMATI ORANG TUA',
    video: [{
      src: 'assets/video/adab-1.mp4',
      label: 'Menghormati Orang Tua',
      description: 'Perhatikan cerita Alya saat bersama Ibu.',
      moralTitle: 'Sayangi Orang Tua',
      moral: 'Hormati dan sayangi Ayah serta Ibu. Dengarkan nasihat mereka, berbicaralah dengan sopan, dan bantulah mereka dengan ikhlas.'
    }]
  },

  2: {
    topic: 'Adab terhadap Guru',
    videoLabel: 'ADAB 2 — MENGHORMATI GURU',
    video: [{
      src: 'assets/video/adab2_menghormati_guru.mp4',
      label: 'Menghormati Guru',
      description: 'Perhatikan sikap Alya saat berada di sekolah.',
      moralTitle: 'Hormati Gurumu',
      moral: 'Dengarkan penjelasan guru, bersikap sopan, dan ucapkan salam ketika bertemu. Guru membantu kita mendapatkan ilmu.'
    }]
  },

  3: {
    topic: 'Adab terhadap Teman',
    videoLabel: 'ADAB 3 — MENYAYANGI TEMAN',
    video: [
      {
        src: 'assets/video/adab3_adegan1.mp4',
        label: 'Adegan 1: Membantu Teman',
        description: 'Perhatikan bagaimana Alya dan Doni membantu Najwa.',
        moralTitle: 'Saling Membantu',
        moral: 'Ketika teman membutuhkan bantuan, bantulah dengan tulus. Teman yang baik saling peduli dan tidak membiarkan temannya kesulitan.'
      },
      {
        src: 'assets/video/adab3_adegan2.mp4',
        label: 'Adegan 2: Mau Berbagi',
        description: 'Perhatikan sikap Alya dan Doni saat bermain bersama.',
        moralTitle: 'Senang Berbagi',
        moral: 'Berbagi membuat teman merasa senang. Mari bermain bersama, saling menghargai, dan tidak bersikap pelit.'
      }
    ]
  },

  4: {
    topic: 'Adab terhadap Lingkungan',
    videoLabel: 'ADAB 4 — MENJAGA LINGKUNGAN',
    video: [{
      src: 'assets/video/adab4_adegan1.mp4',
      label: 'Menjaga Kebersihan Lingkungan',
      description: 'Perhatikan bagaimana Alya dan Doni menjaga lingkungan.',
      moralTitle: 'Jaga Lingkungan Kita',
      moral: 'Buanglah sampah pada tempatnya dan jagalah kebersihan di sekitar kita. Lingkungan yang bersih membuat semua orang nyaman.'
    }]
  },

  5: {
    topic: 'Adab Menghargai Teman yang Berbeda Agama',
    videoLabel: 'ADAB 5 — MENGHARGAI PERBEDAAN AGAMA',
    video: [{
      src: 'assets/video/toleransi-beragama.mp4',
      label: 'Menghargai Perbedaan Agama',
      description: 'Perhatikan bagaimana Alya menghargai teman yang berbeda agama.',
      moralTitle: 'Hargai Perbedaan',
      moral: 'Kita harus menghargai teman yang memiliki agama dan keyakinan berbeda. Jangan mengejek atau mengganggu teman saat beribadah.'
    }]
  },

  6: {
    topic: 'Adab Berbicara dengan Sopan',
    videoLabel: 'ADAB 6 — BERBICARA DENGAN SOPAN',
    video: [{
      src: 'assets/video/Adab Berbicara dengan Sesama.mp4',
      label: 'Berbicara dengan Sopan',
      description: 'Perhatikan cara Alya berbicara kepada orang lain.',
      moralTitle: 'Gunakan Kata yang Baik',
      moral: 'Berbicaralah dengan lembut dan sopan. Biasakan mengucapkan tolong, maaf, dan terima kasih dalam kehidupan sehari-hari.'
    }]
  },

  7: {
    topic: 'Adab Bertamu dengan Sopan',
    videoLabel: 'ADAB 7 — BERTAMU DENGAN SOPAN',
    video: [{
      src: 'assets/video/Adab Bertamu.mp4',
      label: 'Bertamu dengan Sopan',
      description: 'Perhatikan sikap Alya ketika berkunjung ke rumah orang lain.',
      moralTitle: 'Jadilah Tamu yang Baik',
      moral: 'Ketika bertamu, ucapkan salam, minta izin sebelum masuk, dan jaga sikap serta perkataan.'
    }]
  },

  8: {
    topic: 'Adab Berpamitan Sebelum Bepergian',
    videoLabel: 'ADAB 8 — BERPAMITAN SEBELUM BEPERGIAN',
    video: [{
      src: 'assets/video/Adab Bepergian.mp4',
      label: 'Berpamitan Sebelum Bepergian',
      description: 'Perhatikan sikap Alya sebelum pergi dari rumah.',
      moralTitle: 'Jangan Lupa Berpamitan',
      moral: 'Sebelum bepergian, berpamitanlah kepada orang tua, mintalah doa dan izin, serta berdoalah agar perjalanan berjalan lancar.'
    }]
  }
};

// =========================================
// STATUS MATERI
// =========================================

let selectedEpisode = 1;
let activeEpisode = 1;
let activeVideoIndex = 0;

const completedEpisodes = new Set();
let isSeeking = false;

// =========================================
// VIDEO SAMBUTAN
// =========================================

let welcomeFinished = false;
let welcomeCancelled = false;
let welcomeStarted = false;

function stopWelcomeVideo() {
  if (!welcomeVideo) return;

  welcomeCancelled = true;
  welcomeVideo.pause();

  try {
    welcomeVideo.currentTime = 0;
  } catch (error) {
    console.log(error);
  }
}

function startWelcomeVideo() {
  if (!welcomeVideo || welcomeCancelled || welcomeFinished) return;
  if (homeScreen.hidden) return;

  welcomeStarted = true;
  welcomeVideo.muted = false;
  welcomeVideo.volume = 1;

  const playPromise = welcomeVideo.play();

  if (playPromise && typeof playPromise.catch === 'function') {
    playPromise.catch(() => {
      welcomeStarted = false;
      $('musicStatus').textContent =
        'Klik video sambutan untuk memutarnya.';
    });
  }
}

function finishWelcomeVideo() {
  if (welcomeFinished || welcomeCancelled) return;

  welcomeFinished = true;
  welcomeStarted = false;
  welcomeVideo.pause();

  if (!homeScreen.hidden) {
    startHomeMusic();
  }
}

if (welcomeVideo) {
  welcomeVideo.addEventListener('ended', finishWelcomeVideo);

  welcomeVideo.addEventListener('error', () => {
    console.error('Video sambutan tidak dapat dimuat.');
    welcomeFinished = true;

    if (!homeScreen.hidden) {
      startHomeMusic();
    }
  });

  window.addEventListener('load', startWelcomeVideo);
}

let welcomeInteractionHandled = false;

function retryWelcomeAfterInteraction() {
  if (welcomeInteractionHandled) return;

  welcomeInteractionHandled = true;

  if (
    !welcomeCancelled &&
    !welcomeFinished &&
    !welcomeStarted &&
    !homeScreen.hidden
  ) {
    startWelcomeVideo();
  }

  document.removeEventListener('pointerdown', retryWelcomeAfterInteraction);
  document.removeEventListener('keydown', retryWelcomeAfterInteraction);
}

document.addEventListener('pointerdown', retryWelcomeAfterInteraction);
document.addEventListener('keydown', retryWelcomeAfterInteraction);

// =========================================
// MUSIK BERANDA
// =========================================

const homeMusicAudio = new Audio(
  'assets/audio/musik-beranda.mp4'
);

homeMusicAudio.loop = true;
homeMusicAudio.preload = 'auto';

let musicStopTimer = null;
let musicEnabled = false;
let musicVolume = Number($('musicVolume').value) / 100;

homeMusicAudio.volume = musicVolume;

function updateMusicButton() {
  const button = $('homeMusicButton');
  const status = $('musicStatus');

  button.textContent = musicEnabled
    ? '♫ Matikan Musik'
    : '♫ Nyalakan Musik';

  button.classList.toggle('is-playing', musicEnabled);

  if (musicEnabled) {
    status.textContent = 'Musik sedang diputar';
  } else if (!welcomeFinished && !welcomeCancelled) {
    status.textContent = 'Menunggu video sambutan selesai';
  } else {
    status.textContent = 'Musik belum diputar';
  }
}

function stopHomeMusic() {
  musicEnabled = false;

  clearTimeout(musicStopTimer);
  musicStopTimer = null;

  homeMusicAudio.pause();
  homeMusicAudio.currentTime = 0;

  updateMusicButton();
}

async function startHomeMusic() {
  if (!welcomeFinished && !welcomeCancelled) return;
  if (homeScreen.hidden) return;

  try {
    homeMusicAudio.volume = musicVolume;
    await homeMusicAudio.play();

    musicEnabled = true;

    clearTimeout(musicStopTimer);

    const minutes = Number($('musicDuration').value);

    musicStopTimer = setTimeout(() => {
      stopHomeMusic();
    }, minutes * 60 * 1000);

    updateMusicButton();

  } catch (error) {
    musicEnabled = false;
    updateMusicButton();

    $('musicStatus').textContent =
      'Musik gagal diputar. Periksa file dan lokasi audio.';

    console.error('Musik tidak dapat diputar:', error);
  }
}

$('homeMusicButton').addEventListener('click', () => {
  if (musicEnabled) {
    stopHomeMusic();
  } else if (welcomeFinished || welcomeCancelled) {
    startHomeMusic();
  } else {
    $('musicStatus').textContent =
      'Musik akan diputar setelah video sambutan selesai.';
  }
});

$('musicVolume').addEventListener('input', (event) => {
  musicVolume = Number(event.target.value) / 100;
  homeMusicAudio.volume = musicVolume;

  $('musicVolumeValue').textContent =
    `${event.target.value}%`;
});

$('musicDuration').addEventListener('input', (event) => {
  $('musicDurationValue').textContent =
    `${event.target.value} menit`;

  if (musicEnabled) {
    clearTimeout(musicStopTimer);

    musicStopTimer = setTimeout(() => {
      stopHomeMusic();
    }, Number(event.target.value) * 60 * 1000);
  }
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden && musicEnabled) {
    stopHomeMusic();
  }
});

// =========================================
// NAVIGASI HALAMAN
// =========================================

function showOnly(screen) {
  [
    homeScreen,
    materialScreen,
    sceneIntro,
    storySection,
    outroScreen,
    quizSection
  ].forEach(item => {
    item.hidden = true;
  });

  screen.hidden = false;
}

function showMaterialScreen() {
  if (!welcomeFinished && !welcomeCancelled) {
    stopWelcomeVideo();
  }

  stopHomeMusic();
  showOnly(materialScreen);

  episodeTitle.textContent = 'Pilih Materi Adab';
  updateOverallProgress();
  updateHomeQuizButton();
}

$('welcomeContinueButton').addEventListener('click', showMaterialScreen);

$('materialBackButton').addEventListener('click', returnToHome);

function updateOverallProgress() {
  const percent = completedEpisodes.size / 8 * 100;

  episodeProgressBar.style.width = `${percent}%`;

  episodeProgressText.textContent =
    `${completedEpisodes.size} dari 8 materi selesai`;
}

function selectEpisode(number) {
  selectedEpisode = number;

  document.querySelectorAll('.material-choice').forEach(button => {
    button.classList.toggle(
      'active',
      Number(button.dataset.episode) === number
    );
  });
}

document.querySelectorAll('.material-choice').forEach(button => {
  button.addEventListener('click', () => {
    selectEpisode(Number(button.dataset.episode));
  });
});

// =========================================
// PENGANTAR VIDEO
// =========================================

function showSceneIntroduction() {
  const episode = episodes[activeEpisode];
  const video = episode.video[activeVideoIndex];

  sceneVideo.pause();

  showOnly(sceneIntro);

  sceneIntroNumber.textContent =
    `ADAB ${String(activeEpisode).padStart(2, '0')} / ADEGAN ${activeVideoIndex + 1}`;

  sceneIntroTitle.textContent = video.label;
  sceneIntroDescription.textContent = video.description;

  $('sceneIntroStart').textContent =
    activeVideoIndex > 0
      ? 'Lanjut ke Adegan 2 →'
      : 'Mulai Menonton →';

  episodeTitle.textContent = episode.topic;

  updateOverallProgress();
}

function beginEpisode() {
  activeEpisode = selectedEpisode;
  activeVideoIndex = 0;

  stopWelcomeVideo();
  stopHomeMusic();

  loadCurrentVideo();
  showSceneIntroduction();
}

$('homeStartButton').addEventListener('click', beginEpisode);
$('introBackButton').addEventListener('click', returnToHome);
$('sceneIntroStart').addEventListener('click', playCurrentVideo);

// =========================================
// FORMAT WAKTU VIDEO
// =========================================

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '00:00';
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
}

function updateVideoTimeline() {
  const duration = sceneVideo.duration;
  const currentTime = sceneVideo.currentTime;

  if (!Number.isFinite(duration) || duration <= 0) {
    currentTimeLabel.textContent = '00:00';
    durationLabel.textContent = '00:00';
    videoSeek.value = 0;
    videoSeek.disabled = true;
    return;
  }

  videoSeek.disabled = false;
  videoSeek.max = 1000;

  currentTimeLabel.textContent = formatTime(currentTime);
  durationLabel.textContent = formatTime(duration);

  if (!isSeeking) {
    videoSeek.value = Math.round(
      (currentTime / duration) * 1000
    );
  }
}

// =========================================
// NARASI VIDEO
// =========================================

function hideVideoNarration() {
  if (!videoNarration) return;

  videoNarration.textContent = '';
  videoNarration.hidden = true;
  videoNarration.setAttribute('aria-hidden', 'true');
}

function updateVideoNarration() {
  hideVideoNarration();
}

function resetVideoNarration() {
  hideVideoNarration();
}

// =========================================
// PEMUTARAN VIDEO MATERI
// =========================================

function loadCurrentVideo() {
  const episode = episodes[activeEpisode];
  const video = episode.video[activeVideoIndex];

  sceneVideo.pause();
  sceneVideo.pause();
sceneVideo.removeAttribute('src');
sceneVideo.src = new URL(video.src, document.baseURI).href;
  sceneVideo.load();

  sceneLabel.textContent = episode.videoLabel;

  sceneCounter.textContent =
    `Adab ${activeEpisode} · Adegan ${activeVideoIndex + 1}`;

  sceneDescription.textContent = video.description;

  videoSeek.value = 0;
  videoSeek.disabled = true;

  currentTimeLabel.textContent = '00:00';
  durationLabel.textContent = '00:00';

  $('storyMaterialStatus').textContent =
    `Materi ${activeEpisode} dari 8`;

  $('pauseButton').textContent = 'Ⅱ Jeda';

  moralPanel.hidden = true;

  resetVideoNarration();
}

async function playCurrentVideo() {
  stopWelcomeVideo();
  stopHomeMusic();

  showOnly(storySection);
  moralPanel.hidden = true;
  hideVideoNarration();

  console.log('Alamat video:', sceneVideo.currentSrc);
  console.log('Status sebelum play:', sceneVideo.paused);

  sceneVideo.addEventListener('playing', () => {
    console.log('VIDEO BERHASIL MULAI');
  }, { once: true });

  sceneVideo.addEventListener('error', () => {
    console.log('VIDEO ERROR:', sceneVideo.error);
  }, { once: true });

  try {
    await sceneVideo.play();
  } catch (error) {
    console.error('PLAY ERROR:', error.name, error.message);
    console.log('Status setelah gagal:', sceneVideo.paused);
  }
}

sceneVideo.addEventListener('loadedmetadata', updateVideoTimeline);

sceneVideo.addEventListener('timeupdate', () => {
  updateVideoTimeline();
  hideVideoNarration();
});

videoSeek.addEventListener('input', () => {
  if (!Number.isFinite(sceneVideo.duration) || sceneVideo.duration <= 0) {
    return;
  }

  isSeeking = true;

  const targetTime =
    (Number(videoSeek.value) / 1000) * sceneVideo.duration;

  currentTimeLabel.textContent = formatTime(targetTime);
});

videoSeek.addEventListener('change', () => {
  if (!Number.isFinite(sceneVideo.duration) || sceneVideo.duration <= 0) {
    isSeeking = false;
    return;
  }

  sceneVideo.currentTime =
    (Number(videoSeek.value) / 1000) * sceneVideo.duration;

  isSeeking = false;
  updateVideoTimeline();
});

$('pauseButton').addEventListener('click', () => {
  if (sceneVideo.paused) {
    sceneVideo.play().catch(error => console.error(error));
    $('pauseButton').textContent = 'Ⅱ Jeda';
  } else {
    sceneVideo.pause();
    $('pauseButton').textContent = '▶ Lanjutkan';
  }
});

$('restartButton').addEventListener('click', () => {
  sceneVideo.currentTime = 0;
  sceneVideo.play().catch(error => console.error(error));

  $('pauseButton').textContent = 'Ⅱ Jeda';
  hideVideoNarration();
});

// =========================================
// LAYAR PENUH
// =========================================

fullscreenButton.addEventListener('click', async () => {
  try {
    if (videoFrame.requestFullscreen) {
      await videoFrame.requestFullscreen();
    } else if (videoFrame.webkitRequestFullscreen) {
      await videoFrame.webkitRequestFullscreen();
    } else if (sceneVideo.webkitEnterFullscreen) {
      sceneVideo.webkitEnterFullscreen();
    } else {
      alert('Fitur layar penuh tidak didukung oleh browser ini.');
    }
  } catch (error) {
    console.error('Mode layar penuh tidak tersedia:', error);
  }
});

fullscreenExitButton.addEventListener('click', async () => {
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else if (document.webkitFullscreenElement) {
      document.webkitExitFullscreen();
    }
  } catch (error) {
    console.error('Tidak dapat keluar dari layar penuh:', error);
  }
});

function updateFullscreenButtons() {
  const isFullscreen =
    document.fullscreenElement === videoFrame ||
    document.webkitFullscreenElement === videoFrame;

  fullscreenButton.textContent = isFullscreen
    ? '⛶ Sedang Layar Penuh'
    : '⛶ Layar Penuh';

  fullscreenExitButton.hidden = !isFullscreen;
}

document.addEventListener('fullscreenchange', updateFullscreenButtons);
document.addEventListener('webkitfullscreenchange', updateFullscreenButtons);

// =========================================
// PESAN MORAL
// =========================================

function showMoralMessage() {
  const video = episodes[activeEpisode].video[activeVideoIndex];

  sceneVideo.pause();

  moralTitle.textContent = video.moralTitle;
  moralMessage.textContent = video.moral;

  moralPanel.hidden = false;

  moralPanel.scrollIntoView({
    behavior: 'smooth',
    block: 'nearest'
  });
}

$('moralContinueButton').addEventListener('click', continueAfterMoral);

function continueAfterMoral() {
  moralPanel.hidden = true;

  const episode = episodes[activeEpisode];

  if (activeVideoIndex < episode.video.length - 1) {
    activeVideoIndex++;

    loadCurrentVideo();
    showSceneIntroduction();
    return;
  }

  completedEpisodes.add(activeEpisode);

  updateOverallProgress();
  showEpisodeOutro();
}

sceneVideo.addEventListener('ended', showMoralMessage);

// =========================================
// AKHIR MATERI
// =========================================

function showEpisodeOutro() {
  const episode = episodes[activeEpisode];

  showOnly(outroScreen);

  $('outroTitle').textContent = 'Materi Selesai!';

  $('outroMessage').textContent =
    `Kamu sudah menyelesaikan ${episode.topic}. Terus praktikkan adab baik dalam kehidupan sehari-hari, ya!`;

  if (completedEpisodes.size === 8) {
    $('outroTitle').textContent = 'Semua Materi Selesai!';

    $('outroMessage').textContent =
      'Hebat! Kamu sudah menyelesaikan kedelapan materi adab. Sekarang saatnya menguji pemahamanmu melalui kuis!';
  }

  updateHomeQuizButton();
}

$('outroReplayButton').addEventListener('click', () => {
  activeVideoIndex = 0;
  loadCurrentVideo();
  showSceneIntroduction();
});

$('outroHomeButton').addEventListener('click', returnToHome);
$('outroQuizButton').addEventListener('click', showQuiz);

// =========================================
// KEMBALI KE BERANDA
// =========================================

function returnToHome() {
  stopHomeMusic();

  sceneVideo.pause();
  sceneVideo.removeAttribute('src');
  sceneVideo.load();

  moralPanel.hidden = true;

  showOnly(homeScreen);

  updateOverallProgress();
  updateHomeQuizButton();

  if (welcomeFinished || welcomeCancelled) {
    startHomeMusic();
  } else {
    startWelcomeVideo();
  }
}

$('backHomeButton').addEventListener('click', returnToHome);

$('brandHome').addEventListener('click', (event) => {
  event.preventDefault();
  returnToHome();
});

function updateHomeQuizButton() {
  $('homeQuizButton').hidden = false;
}

$('homeQuizButton').addEventListener('click', showQuiz);

// =========================================
// 13 SOAL KUIS
// =========================================

const questions = [
  {
    question: 'Ketika Ibu sedang memasak dan membutuhkan bantuan, sikap Alya sebaiknya ...',
    options: [
      'Pura-pura tidak mendengar',
      'Membantu Ibu dengan senang hati',
      'Tetap bermain tanpa peduli'
    ],
    answer: 1,
    explanation: 'Membantu orang tua merupakan salah satu bentuk kasih sayang dan penghormatan kepada mereka.'
  },

  {
    question: 'Alya ingin pergi bermain ke rumah temannya. Apa yang harus dilakukan Alya sebelum pergi?',
    options: [
      'Langsung meninggalkan rumah',
      'Pergi tanpa memberi tahu siapa pun',
      'Meminta izin dan berpamitan kepada orang tua'
    ],
    answer: 2,
    explanation: 'Kita harus meminta izin dan berpamitan kepada orang tua sebelum bepergian.'
  },

  {
    question: 'Saat guru sedang menjelaskan pelajaran di depan kelas, sikap yang benar adalah ...',
    options: [
      'Mendengarkan dan memperhatikan guru',
      'Mengobrol dengan teman',
      'Bermain sendiri di dalam kelas'
    ],
    answer: 0,
    explanation: 'Mendengarkan penjelasan guru adalah bentuk menghormati guru.'
  },

  {
    question: 'Ketika bertemu guru di sekolah, sebaiknya kita ...',
    options: [
      'Berpura-pura tidak melihat',
      'Menyapa guru dengan sopan',
      'Berteriak memanggil guru'
    ],
    answer: 1,
    explanation: 'Menyapa guru dengan sopan merupakan salah satu adab kepada guru.'
  },

  {
    question: 'Ketika melihat buku milik Najwa terjatuh, Alya sebaiknya ...',
    options: [
      'Menertawakan Najwa',
      'Membiarkan buku berserakan',
      'Membantu mengambil buku tersebut'
    ],
    answer: 2,
    explanation: 'Membantu teman yang sedang kesulitan merupakan contoh sikap peduli.'
  },

  {
    question: 'Doni ingin bermain bersama Alya menggunakan mainan mobil-mobilannya. Sikap Alya sebaiknya ...',
    options: [
      'Berbagi mainan dengan Doni',
      'Menyembunyikan semua mainannya',
      'Melarang Doni ikut bermain'
    ],
    answer: 0,
    explanation: 'Berbagi dengan teman membuat hubungan pertemanan menjadi lebih baik.'
  },

  {
    question: 'Saat melihat sampah berserakan di halaman sekolah, apa yang sebaiknya dilakukan?',
    options: [
      'Membiarkannya',
      'Memungut dan membuangnya ke tempat sampah',
      'Menendangnya ke halaman lain'
    ],
    answer: 1,
    explanation: 'Membuang sampah pada tempatnya merupakan salah satu cara menjaga kebersihan lingkungan.'
  },

  {
    question: 'Salah satu cara menjaga lingkungan sekolah agar tetap asri adalah ...',
    options: [
      'Memetik semua bunga',
      'Mencoret-coret dinding',
      'Merawat tanaman dan menjaga kebersihan'
    ],
    answer: 2,
    explanation: 'Merawat tanaman dan menjaga kebersihan membuat lingkungan sekolah nyaman.'
  },

  {
    question: 'Cindy memiliki agama yang berbeda dengan Alya dan Doni. Bagaimana sikap mereka terhadap Cindy?',
    options: [
      'Tetap berteman dan saling menghargai',
      'Menjauhi Cindy',
      'Mengejek keyakinan Cindy'
    ],
    answer: 0,
    explanation: 'Kita harus menghargai perbedaan agama dan tetap berteman dengan baik.'
  },

  {
    question: 'Ketika Cindy sedang beribadah, apa yang sebaiknya dilakukan Alya?',
    options: [
      'Mengajaknya bermain',
      'Menghormati dan tidak mengganggunya',
      'Menertawakan cara ibadahnya'
    ],
    answer: 1,
    explanation: 'Menghormati teman yang sedang beribadah merupakan bentuk toleransi.'
  },

  {
    question: 'Ketika tidak sengaja menyakiti perasaan teman melalui perkataan, sebaiknya kita ...',
    options: [
      'Menyalahkan teman',
      'Berpura-pura tidak tahu',
      'Meminta maaf dengan tulus'
    ],
    answer: 2,
    explanation: 'Meminta maaf dengan tulus menunjukkan bahwa kita menghargai perasaan orang lain.'
  },

  {
    question: 'Sinta datang berkunjung ke rumah Alya. Apa yang sebaiknya dilakukan Sinta sebelum masuk rumah?',
    options: [
      'Mengucapkan salam dan meminta izin',
      'Langsung masuk tanpa izin',
      'Berteriak dari luar rumah'
    ],
    answer: 0,
    explanation: 'Mengucapkan salam dan meminta izin merupakan adab ketika bertamu.'
  },

  {
    question: 'Sebelum memulai perjalanan, selain berpamitan kepada orang tua, kita dianjurkan untuk ...',
    options: [
      'Terburu-buru berangkat',
      'Berdoa agar selamat sampai tujuan',
      'Melupakan pesan orang tua'
    ],
    answer: 1,
    explanation: 'Berdoa sebelum bepergian merupakan kebiasaan baik agar perjalanan diberikan keselamatan.'
  }
];

// =========================================
// STATUS KUIS
// =========================================

let questionIndex = 0;
let correctCount = 0;
let answered = false;
let quizAudioToken = 0;

const quizQuestionNumber = $('quizQuestionNumber');
const quizScore = $('quizScore');
const quizProgress = $('quizProgress');
const quizQuestion = $('quizQuestion');
const quizOptions = $('quizOptions');
const quizFeedback = $('quizFeedback');
const quizNext = $('quizNext');
const quizContainer = $('quizContainer');
const quizResult = $('quizResult');

// =========================================
// AUDIO KUIS
// =========================================

const quizCorrectAudio = new Audio(
  'assets/audio/jawaban-benar.mp4'
);

const quizWrongAudio = new Audio(
  'assets/audio/jawaban-salah.mp4'
);

const correctSpeechAudio = new Audio(
  'assets/audio/teks jawaban-benar.mp3'
);

const wrongSpeechAudio = new Audio(
  'assets/audio/teks jawaban-salah.mp3'
);

const questionAudios = Array.from(
  { length: 13 },
  (_, index) => {
    const audio = new Audio(
      `assets/audio/soal ${index + 1}.mp3`
    );

    audio.preload = 'auto';
    return audio;
  }
);

[
  quizCorrectAudio,
  quizWrongAudio,
  correctSpeechAudio,
  wrongSpeechAudio
].forEach(audio => {
  audio.preload = 'auto';
});

function stopAllQuizAudio() {
  quizAudioToken++;

  [
    quizCorrectAudio,
    quizWrongAudio,
    correctSpeechAudio,
    wrongSpeechAudio,
    ...questionAudios
  ].forEach(audio => {
    audio.pause();

    try {
      audio.currentTime = 0;
    } catch (error) {
      console.log(error);
    }

    audio.onended = null;
    audio.onerror = null;
  });
}

function playQuestionAudio(index) {
  stopAllQuizAudio();

  const audio = questionAudios[index];
  if (!audio) return;

  audio.currentTime = 0;

  audio.play().catch(error => {
    console.log('Audio pertanyaan tidak dapat diputar:', error);
  });
}

function playAnswerAudio(isCorrect) {
  const token = ++quizAudioToken;

  const effectAudio = isCorrect
    ? quizCorrectAudio
    : quizWrongAudio;

  const speechAudio = isCorrect
    ? correctSpeechAudio
    : wrongSpeechAudio;

  [
    quizCorrectAudio,
    quizWrongAudio,
    correctSpeechAudio,
    wrongSpeechAudio,
    ...questionAudios
  ].forEach(audio => {
    audio.pause();

    try {
      audio.currentTime = 0;
    } catch (error) {
      console.log(error);
    }

    audio.onended = null;
    audio.onerror = null;
  });

  quizNext.hidden = true;

  const finishAudio = () => {
    if (token === quizAudioToken) {
      quizNext.hidden = false;
    }
  };

  speechAudio.onended = finishAudio;
  speechAudio.onerror = finishAudio;

  effectAudio.onended = () => {
    if (token !== quizAudioToken) return;

    speechAudio.currentTime = 0;

    speechAudio.play().catch(error => {
      console.log('Audio narasi tidak dapat diputar:', error);
      finishAudio();
    });
  };

  effectAudio.onerror = () => {
    if (token !== quizAudioToken) return;

    speechAudio.play().catch(finishAudio);
  };

  effectAudio.play().catch(error => {
    console.log('Efek jawaban tidak dapat diputar:', error);

    if (token !== quizAudioToken) return;

    speechAudio.play().catch(finishAudio);
  });

  setTimeout(() => {
    if (token !== quizAudioToken || !quizNext.hidden) return;

    if (effectAudio.paused && speechAudio.paused) {
      quizNext.hidden = false;
    }
  }, 15000);
}

// =========================================
// ANIMASI REAKSI ALYA
// =========================================

function showQuizReaction(isCorrect) {
  document.querySelectorAll('.quiz-reaction').forEach(item => {
    item.remove();
  });

  const reaction = document.createElement('div');

  reaction.className = isCorrect
    ? 'quiz-reaction reaction-correct'
    : 'quiz-reaction reaction-wrong';

  const message = document.createElement('div');
  message.className = 'quiz-reaction-message';

  const character = document.createElement('div');
  character.className = 'quiz-alya';

  character.innerHTML = `
    <svg viewBox="0 0 220 245" xmlns="http://www.w3.org/2000/svg"
      role="img" aria-label="${isCorrect ? 'Alya sangat gembira' : 'Alya sedang sedih'}">

      ${
        isCorrect
        ? `
          <path d="M76 157 Q52 139 39 104"
            fill="none" stroke="#fff" stroke-width="23"
            stroke-linecap="round"/>
          <path d="M144 157 Q168 139 181 104"
            fill="none" stroke="#fff" stroke-width="23"
            stroke-linecap="round"/>
          <path d="M39 111 Q25 104 29 91 Q33 82 41 89
            L47 98 Q52 85 59 91 Q64 98 51 111Z"
            fill="#f2bd9e"/>
          <path d="M181 111 Q195 104 191 91 Q187 82 179 89
            L173 98 Q168 85 161 91 Q156 98 169 111Z"
            fill="#f2bd9e"/>
        `
        : `
          <path d="M73 160 Q51 174 47 207"
            fill="none" stroke="#fff" stroke-width="23"
            stroke-linecap="round"/>
          <path d="M147 160 Q169 174 173 207"
            fill="none" stroke="#fff" stroke-width="23"
            stroke-linecap="round"/>
          <ellipse cx="47" cy="211" rx="10" ry="12" fill="#f2bd9e"/>
          <ellipse cx="173" cy="211" rx="10" ry="12" fill="#f2bd9e"/>
        `
      }

      <path d="M53 224 Q55 157 82 148
        L138 148 Q165 157 167 224Z"
        fill="#fff" stroke="#e8dce2" stroke-width="2"/>

      <path d="M81 151 L110 177 L139 151"
        fill="#fff7fa" stroke="#e8dce2" stroke-width="2"/>

      <path d="M101 163 L110 176 L119 163
        L115 205 L110 211 L105 205Z"
        fill="#d94e88"/>

      <path d="M53 210 Q110 224 167 210
        L169 235 L51 235Z"
        fill="#d94e88"/>

      <path d="M110 12
        C65 12 37 43 37 91
        C37 123 49 143 42 174
        Q72 195 110 195
        Q148 195 178 174
        C171 143 183 123 183 91
        C183 43 155 12 110 12Z"
        fill="#fff" stroke="#e6dce2" stroke-width="3"/>

      <ellipse cx="110" cy="94" rx="43" ry="49" fill="#f8c9ad"/>

      <path d="M67 78 Q72 36 110 32
        Q148 36 153 78"
        fill="none" stroke="#f3edf0"
        stroke-width="8" stroke-linecap="round"/>

      ${
        isCorrect
        ? `
          <path d="M82 88 Q91 76 101 88"
            fill="none" stroke="#49313e"
            stroke-width="4" stroke-linecap="round"/>
          <path d="M119 88 Q129 76 138 88"
            fill="none" stroke="#49313e"
            stroke-width="4" stroke-linecap="round"/>
          <path d="M91 108 Q110 132 129 108
            Q110 139 91 108Z"
            fill="#fff" stroke="#c76a75"
            stroke-width="2.5"/>
        `
        : `
          <path d="M82 83 Q91 89 101 85"
            fill="none" stroke="#49313e"
            stroke-width="3.5" stroke-linecap="round"/>
          <path d="M119 85 Q129 89 138 83"
            fill="none" stroke="#49313e"
            stroke-width="3.5" stroke-linecap="round"/>
          <ellipse cx="92" cy="98" rx="4.5" ry="6" fill="#49313e"/>
          <ellipse cx="128" cy="98" rx="4.5" ry="6" fill="#49313e"/>
          <path d="M96 121 Q110 108 124 121"
            fill="none" stroke="#c76a75"
            stroke-width="4" stroke-linecap="round"/>
        `
      }

      <ellipse cx="78" cy="107" rx="8" ry="5" fill="#ef9ca8" opacity=".65"/>
      <ellipse cx="142" cy="107" rx="8" ry="5" fill="#ef9ca8" opacity=".65"/>
      <circle cx="110" cy="102" r="2" fill="#e9a98c"/>

      <path d="M110 25 L113 32 L120 35
        L113 38 L110 45 L107 38
        L100 35 L107 32Z"
        fill="#f3a7c1"/>
    </svg>
  `;

  const title = document.createElement('div');
  title.className = 'quiz-reaction-title';

  title.textContent = isCorrect
    ? 'Yeay! Jawabanmu benar!'
    : 'Ups, jawabanmu belum tepat.';

  const subtitle = document.createElement('div');
  subtitle.className = 'quiz-reaction-subtitle';

  subtitle.textContent = isCorrect
    ? 'Hebat sekali! Terus semangat, ya!'
    : 'Jangan menyerah, ya! Ayo coba lagi!';

  message.appendChild(character);
  message.appendChild(title);
  message.appendChild(subtitle);

  reaction.appendChild(message);

  const decorations = isCorrect
    ? ['✦', '♡', '✧', '★', '✦', '♡']
    : ['♡', '✧', '…', '♡'];

  decorations.forEach(symbol => {
    const decoration = document.createElement('span');

    decoration.className = 'quiz-decoration';
    decoration.textContent = symbol;

    decoration.style.left = `${10 + Math.random() * 80}%`;
    decoration.style.top = `${20 + Math.random() * 60}%`;

    decoration.style.setProperty(
      '--move-x',
      `${Math.random() * 180 - 90}px`
    );

    decoration.style.setProperty(
      '--move-y',
      `${Math.random() * 180 - 90}px`
    );

    reaction.appendChild(decoration);
  });

  document.body.appendChild(reaction);

  setTimeout(() => {
    reaction.remove();
  }, 2200);
}

// =========================================
// TAMPILKAN KUIS
// =========================================

function showQuiz() {
  stopWelcomeVideo();
  stopHomeMusic();
  stopAllQuizAudio();

  sceneVideo.pause();

  showOnly(quizSection);

  questionIndex = 0;
  correctCount = 0;

  showQuestion();

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

// =========================================
// TAMPILKAN PERTANYAAN
// =========================================

function showQuestion() {
  answered = false;

  quizContainer.hidden = false;
  quizResult.hidden = true;

  const question = questions[questionIndex];

  quizQuestionNumber.textContent =
    `Pertanyaan ${questionIndex + 1} dari ${questions.length}`;

  quizScore.textContent =
    `${correctCount} / ${questions.length} Benar`;

  quizProgress.style.width =
    `${(questionIndex + 1) / questions.length * 100}%`;

  quizQuestion.textContent = question.question;

  quizFeedback.textContent = '';
  quizFeedback.className = '';

  quizNext.hidden = true;

  quizNext.textContent =
    questionIndex === questions.length - 1
      ? 'Lihat Hasil →'
      : 'Pertanyaan Berikutnya →';

  quizOptions.innerHTML = '';

  question.options.forEach((option, index) => {
    const button = document.createElement('button');

    button.type = 'button';
    button.className = 'quiz-option';

    const letter = document.createElement('span');
    letter.className = 'option-letter';
    letter.textContent = String.fromCharCode(65 + index);

    const text = document.createElement('span');
    text.textContent = option;

    button.appendChild(letter);
    button.appendChild(text);

    button.addEventListener('click', () => {
      answerQuestion(index, button);
    });

    quizOptions.appendChild(button);
  });

  playQuestionAudio(questionIndex);
}

// =========================================
// PERIKSA JAWABAN
// =========================================

function answerQuestion(selectedAnswer, selectedButton) {
  if (answered) return;

  answered = true;

  const question = questions[questionIndex];

  const buttons = [
    ...quizOptions.querySelectorAll('button')
  ];

  buttons.forEach(button => {
    button.disabled = true;
  });

  if (selectedAnswer === question.answer) {
    correctCount++;

    selectedButton.classList.add('correct');

    quizFeedback.textContent =
      `Hebat! ${question.explanation}`;

    quizFeedback.className = 'correct';

    showQuizReaction(true);
    playAnswerAudio(true);

  } else {
    selectedButton.classList.add('wrong');
    buttons[question.answer].classList.add('correct');

    quizFeedback.textContent =
      `Belum tepat. ${question.explanation}`;

    quizFeedback.className = 'wrong';

    showQuizReaction(false);
    playAnswerAudio(false);
  }

  quizScore.textContent =
    `${correctCount} / ${questions.length} Benar`;
}

// =========================================
// PERTANYAAN BERIKUTNYA
// =========================================

function nextQuestion() {
  if (!answered) return;

  stopAllQuizAudio();

  questionIndex++;

  if (questionIndex < questions.length) {
    showQuestion();
  } else {
    showQuizResult();
  }
}

quizNext.addEventListener('click', nextQuestion);

// =========================================
// HASIL KUIS
// =========================================

function showQuizResult() {
  stopAllQuizAudio();

  quizContainer.hidden = true;
  quizResult.hidden = false;

  const percentage = Math.round(
    (correctCount / questions.length) * 100
  );

  if (percentage === 100) {
    $('resultMessage').textContent =
      'Hebat sekali! Kamu memahami seluruh materi adab dengan sangat baik! 🥳';

  } else if (percentage >= 60) {
    $('resultMessage').textContent =
      'Bagus! Terus belajar dan biasakan adab baik setiap hari! 🌸';

  } else {
    $('resultMessage').textContent =
      'Jangan menyerah! Kamu bisa mempelajari kembali materi dan mencoba lagi. 💗';
  }

  $('finalScore').textContent = `${percentage} / 100`;
}

// =========================================
// ULANGI KUIS
// =========================================

$('retryQuiz').addEventListener('click', () => {
  stopAllQuizAudio();

  questionIndex = 0;
  correctCount = 0;

  showQuestion();
});

// =========================================
// TOMBOL KEMBALI
// =========================================

$('nextEpisodeButton').addEventListener('click', returnToHome);

// =========================================
// KONDISI AWAL
// =========================================

function updateMusicDurationLabel() {
  $('musicDurationValue').textContent =
    `${$('musicDuration').value} menit`;
}

updateMusicButton();
updateMusicDurationLabel();

$('musicVolumeValue').textContent =
  `${$('musicVolume').value}%`;

episodeProgressBar.style.width = '0%';

showOnly(homeScreen);
selectEpisode(1);
updateOverallProgress();
updateHomeQuizButton();
updateVideoTimeline();
updateFullscreenButtons();
