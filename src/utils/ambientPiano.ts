/** Background song from public/media/song.mp3 */
const START_AT = 107; // seconds (1:47). Use 0 to start at the beginning.
const VOLUME = 0.1; // 10%
const SPEED = 0.75;

const song = new Audio('/media/song.mp3');
song.volume = VOLUME;
song.defaultPlaybackRate = song.playbackRate = SPEED;
song.addEventListener('loadedmetadata', () => { song.currentTime = START_AT; }, { once: true });
song.onended = () => { song.currentTime = START_AT; void song.play(); };

let wanted = false;
const play = () => { void song.play().catch(() => {}); };

export const ambientPiano = {
  async start() { wanted = true; play(); },
  toggle() {
    wanted = !wanted;
    if (wanted) play(); else song.pause();
    return wanted;
  },
  setDucked(ducked: boolean) {
    if (!wanted) return;
    if (ducked) song.pause(); else play();
  },
  stop() { wanted = false; song.pause(); },
};

play(); // autoplay attempt; "Open my letter" is the fallback
