/** Background song played through the visible YouTube player. */
const VIDEO_ID = 'naUqWQ-of6o'; // the part after "v=" in the YouTube linkhttps://github.com/YoussefRouatbi/nermine-2027/blob/main/src/utils/ambientPiano.ts
const START_AT = 107; // seconds where your line begins, e.g. 1:05 = 65
const VOLUME = 25; // 0 to 100

class SongEngine {
  private player: any = null;
  private ready = false;
  private wantPlay = false;
  private muted = false;

  constructor() {
    if (typeof window === 'undefined') return;
    const box = document.createElement('div');
    box.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:60;width:200px;height:200px';
    const target = document.createElement('div');
    box.appendChild(target);
    document.body.appendChild(box);

    const w = window as any;
    w.onYouTubeIframeAPIReady = () => {
      this.player = new w.YT.Player(target, {
        width: 200,
        height: 200,
        videoId: VIDEO_ID,
        playerVars: { start: START_AT, playsinline: 1 },
        events: {
          onStateChange: (e: any) => {
            if (e.data === 0) {
              this.player.seekTo(START_AT, true); // replay from the same line
              this.player.playVideo();
            }
          },
          onReady: () => {
            this.ready = true;
            this.player.setVolume(VOLUME);
            this.player.playVideo(); // try autoplay (browser may block it)
          },
        },
      });
    };
    const script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(script);
  }

  async start() {
    this.wantPlay = true;
    this.muted = false;
    if (this.ready) this.player.playVideo();
  }

  /** Pause while the user watches our video */
  setDucked(ducked: boolean) {
    if (!this.ready || !this.wantPlay || this.muted) return;
    if (ducked) this.player.pauseVideo();
    else this.player.playVideo();
  }

  toggle(): boolean {
    if (!this.wantPlay || this.muted) {
      void this.start();
      return true;
    }
    this.muted = true;
    if (this.ready) this.player.pauseVideo();
    return false;
  }

  stop() {
    this.wantPlay = false;
    if (this.ready) this.player.pauseVideo();
  }
}

export const ambientPiano = new SongEngine();
