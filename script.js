const audio = document.getElementById('song');
const playButton = document.getElementById('playButton');
const playIcon = document.getElementById('playIcon');
const seekBar = document.getElementById('seekBar');
const currentTime = document.getElementById('currentTime');
const duration = document.getElementById('duration');
const status = document.getElementById('playerStatus');

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}

playButton.addEventListener('click', async () => {
  if (audio.paused) {
    try {
      await audio.play();
      status.textContent = 'Playing our song ♡';
    } catch (error) {
      status.textContent = 'Please tap play again to start the song.';
    }
  } else {
    audio.pause();
    status.textContent = 'Paused — our song will be right here.';
  }
});

audio.addEventListener('play', () => {
  playIcon.textContent = 'Ⅱ';
  playButton.setAttribute('aria-label', 'Pause song');
});
audio.addEventListener('pause', () => {
  playIcon.textContent = '▶';
  playButton.setAttribute('aria-label', 'Play song');
});
audio.addEventListener('loadedmetadata', () => {
  duration.textContent = formatTime(audio.duration);
});
audio.addEventListener('timeupdate', () => {
  currentTime.textContent = formatTime(audio.currentTime);
  if (Number.isFinite(audio.duration) && audio.duration > 0) {
    seekBar.value = (audio.currentTime / audio.duration) * 100;
  }
});
seekBar.addEventListener('input', () => {
  if (Number.isFinite(audio.duration) && audio.duration > 0) {
    audio.currentTime = (Number(seekBar.value) / 100) * audio.duration;
  }
});
audio.addEventListener('ended', () => {
  status.textContent = 'A little reminder that I choose you, always. ♡';
});
audio.addEventListener('error', () => {
  status.textContent = 'The song file could not be loaded. Check that song.mp3 is in the same folder as index.html.';
});
