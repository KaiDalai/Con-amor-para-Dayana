// Configura aquí tus 12 fotos y canciones (una por cada cuadro alrededor del corazón)
const recuerdos = [
    // Fila 1 (4 fotos arriba)
    { img: 'assets/fotos/foto1.jpeg', audio: 'assets/musica/Like you do - Joji.mp3', titulo: 'Like you do - Joji ❤️' },
    { img: 'assets/fotos/foto2.jpeg', audio: 'assets/musica/You - Don toliver.mpeg', titulo: 'You - Don toliver ❤️' },
    { img: 'assets/fotos/foto3.jpeg', audio: 'assets/musica/Como antes - Bad Bunny.mp3', titulo: 'Como antes - Bad Bunny ❤️' },
    { img: 'assets/fotos/foto4.jpeg', audio: 'assets/musica/La original - Neutro Shorty.mp3', titulo: 'La original - Neutro Shorty ❤️' },

    // Fila 2 (2 fotos a los lados del corazón)
    { img: 'assets/fotos/foto5.jpeg', audio: 'assets/musica/Nadie como tu - Reis Belico.mp3', titulo: 'Nadie como tu - Reis Belico ❤️' },
    { img: 'assets/fotos/foto6.jpeg', audio: 'assets/musica/Sweater weather - The Neighbourhood.mp3', titulo: 'Sweater weather - The Neighbourhood ❤️' },

    // Fila 3 (2 fotos a los lados del texto inferior)
    { img: 'assets/fotos/foto7.jpeg', audio: 'assets/musica/My eyes - Travis Scott.mp3', titulo: 'My eyes - Travis Scott ❤️' },
    { img: 'assets/fotos/foto8.jpeg', audio: 'assets/musica/Congratulations - Mac Miller.mp3', titulo: 'Congratulations - Mac Miller ❤️' },

    // Fila 4 (4 fotos abajo)
    { img: 'assets/fotos/foto9.jpeg', audio: 'assets/musica/Te quiero - Canserbero.mp3', titulo: 'Te quiero - Canserbero ❤️' },
    { img: 'assets/fotos/foto10.jpeg', audio: 'assets/musica/Die for you - The Weeknd.mp3', titulo: 'Die for you - The Weeknd ❤️' },
    { img: 'assets/fotos/foto11.jpeg', audio: 'assets/musica/PPC - Roa.mp3', titulo: 'PPC - Roa ❤️' },
    { img: 'assets/fotos/foto12.jpeg', audio: 'assets/musica/I wanna be yours - Artick Monkeys.mp3', titulo: 'I wanna be yours - Artick Monkeys 💖' }
];

// Posiciones exactas [fila, columna] en la cuadrícula 4x4 dejando el centro libre
const posicionesGrid = [
    [1, 1], [1, 2], [1, 3], [1, 4],
    [2, 1],                 [2, 4],
    [3, 1],                 [3, 4],
    [4, 1], [4, 2], [4, 3], [4, 4]
];

const grid = document.getElementById('collage-grid');
const audioPlayer = document.getElementById('audio-player');
const modal = document.getElementById('music-modal');
const closeModalBtn = document.getElementById('close-modal-btn');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const playerArtwork = document.querySelector('.player-artwork');
const togglePlayBtn = document.getElementById('toggle-play-btn');
const progressBarFill = document.getElementById('progress-bar-fill');
const currentTimeEl = document.getElementById('current-time');
const durationTimeEl = document.getElementById('duration-time');

audioPlayer.loop = true;

function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

function updatePlayUI(isPlaying) {
    if (isPlaying) {
        togglePlayBtn.textContent = '❚❚ Pausar';
        playerArtwork.classList.add('playing');
    } else {
        togglePlayBtn.textContent = '▶ Reproducir';
        playerArtwork.classList.remove('playing');
    }
}

function openPlayer(item) {
    modalImg.src = item.img;
    modalImg.alt = item.titulo;
    modalTitle.textContent = item.titulo;

    progressBarFill.style.width = '0%';
    currentTimeEl.textContent = '0:00';
    durationTimeEl.textContent = '0:00';

    audioPlayer.src = item.audio;
    audioPlayer.currentTime = 0;

    modal.classList.remove('hidden');

    audioPlayer.play()
        .then(() => updatePlayUI(true))
        .catch(() => updatePlayUI(false));
}

function closePlayer() {
    audioPlayer.pause();
    audioPlayer.currentTime = 0;
    updatePlayUI(false);
    modal.classList.add('hidden');
}

function renderCollage() {
const img = document.createElement('img');
img.src = item.img;
img.alt = item.titulo;
img.style.objectPosition = item.pos || '50% 15%';
card.appendChild(img);
    recuerdos.slice(0, 12).forEach((item, index) => {
        const [row, col] = posicionesGrid[index];

        const card = document.createElement('div');
        card.className = 'photo-card';
        card.style.gridRow = row;
        card.style.gridColumn = col;

        const img = document.createElement('img');
        img.src = item.img;
        img.alt = item.titulo;
        card.appendChild(img);

        card.addEventListener('click', () => openPlayer(item));

modalImg.src = item.img;
modalImg.alt = item.titulo;
modalImg.style.objectPosition = item.pos || '50% 12%';
        grid.appendChild(card);
    });
}

togglePlayBtn.addEventListener('click', () => {
    if (audioPlayer.paused) {
        audioPlayer.play()
            .then(() => updatePlayUI(true))
            .catch(() => updatePlayUI(false));
    } else {
        audioPlayer.pause();
        updatePlayUI(false);
    }
});

audioPlayer.addEventListener('loadedmetadata', () => {
    durationTimeEl.textContent = formatTime(audioPlayer.duration);
});

audioPlayer.addEventListener('timeupdate', () => {
    if (!audioPlayer.duration) return;
    const percent = (audioPlayer.currentTime / audioPlayer.duration) * 100;
    progressBarFill.style.width = `${percent}%`;
    currentTimeEl.textContent = formatTime(audioPlayer.currentTime);
    durationTimeEl.textContent = formatTime(audioPlayer.duration);
});

closeModalBtn.addEventListener('click', closePlayer);

// También permite cerrar tocando el fondo oscuro fuera de la tarjeta
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closePlayer();
    }
});

renderCollage();