document.addEventListener('DOMContentLoaded', () => {
    
    const audio = document.getElementById('audio');
    const audioSource = document.getElementById('audioSource');
    const playBtn = document.getElementById('btn-play');
    const nextBtn = document.getElementById('btn-seg');
    const prevBtn = document.getElementById('btn-ant');
    
   
    const progressBar = document.getElementById('progress-bar');
    const barFill = document.getElementById('bar-fill');
    const currentTimeEl = document.getElementById('timein');
    const totalTimeEl = document.getElementById('timefn');

  
    const songTitleDisplay = document.querySelector('.lyrics-nom1');
    const artistNameDisplay = document.querySelector('.lyrics-nom2');
    const playerImgDisplay = document.querySelector('.lyrics-foto');

    const playlistCards = document.querySelectorAll('.play-list');
    let currentIndex = 0;

    function playSong(index) {
        if (index < 0) index = playlistCards.length - 1;
        if (index >= playlistCards.length) index = 0;

        const card = playlistCards[index];
        currentIndex = index;

        const src = card.getAttribute('data-src');
        const title = card.getAttribute('data-title');
        const artist = card.getAttribute('data-artist');
        const cover = card.getAttribute('data-cover');

        
        audioSource.src = src;
        audio.load();
        audio.play();

        if (songTitleDisplay) songTitleDisplay.textContent = title;
        if (artistNameDisplay) artistNameDisplay.textContent = artist;
        if (playerImgDisplay) playerImgDisplay.src = cover;

        updatePlayButton(true);
    }

    function updatePlayButton(isPlaying) {
        const equalizer = document.querySelector('.equalizer');
        if (isPlaying) {
            playBtn.textContent = 'II'; 
            if (equalizer) equalizer.classList.remove('paused');
        } else {
            playBtn.textContent = '▶'; 
            if (equalizer) equalizer.classList.add('paused');
        }
    }

    playBtn.addEventListener('click', () => {
        if (audio.paused) {
            
            if (!audioSource.src || audioSource.src.includes('undefined')) {
                playSong(0);
            } else {
                audio.play();
                updatePlayButton(true);
            }
        } else {
            audio.pause();
            updatePlayButton(false);
        }
    });

    nextBtn.addEventListener('click', () => playSong(currentIndex + 1));
    prevBtn.addEventListener('click', () => playSong(currentIndex - 1));

    playlistCards.forEach((card, index) => {
        card.addEventListener('click', () => {
            playSong(index);
        });
    });

    audio.addEventListener('ended', () => playSong(currentIndex + 1));


    function formatTime(seconds) {
        if (isNaN(seconds)) return "0:00";
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    audio.addEventListener('timeupdate', () => {
        if (audio.duration) {
            const percent = (audio.currentTime / audio.duration) * 100;
            if (barFill) barFill.style.width = `${percent}%`;
            if (currentTimeEl) currentTimeEl.textContent = formatTime(audio.currentTime);
        }
    });

    
    audio.addEventListener('loadedmetadata', () => {
        if (totalTimeEl) totalTimeEl.textContent = formatTime(audio.duration);
    });

    if (progressBar) {
        progressBar.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const percent = clickX / rect.width;
            audio.currentTime = percent * audio.duration;
        });
    }
});