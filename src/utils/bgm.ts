// BGM Player for EROS Cyberpunk Cupid Theme
class BGMPlayer {
  private audio: HTMLAudioElement | null = null;
  private isPlaying = false;
  private audioUrl = 'https://raw.githubusercontent.com/W4vy0/loveop/main/cupid-2.mp3';

  private initAudio() {
    if (!this.audio) {
      this.audio = new Audio(this.audioUrl);
      this.audio.loop = true;
      this.audio.volume = 0.4;
    }
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }

  public start() {
    this.initAudio();
    if (this.audio) {
      this.audio
        .play()
        .then(() => {
          this.isPlaying = true;
        })
        .catch((err) => {
          console.warn('Audio playback error:', err);
          this.isPlaying = false;
        });
      this.isPlaying = true;
    }
  }

  public stop() {
    if (this.audio) {
      this.audio.pause();
    }
    this.isPlaying = false;
  }

  public getStatus(): boolean {
    return this.isPlaying;
  }
}

export const bgmSynth = new BGMPlayer();
