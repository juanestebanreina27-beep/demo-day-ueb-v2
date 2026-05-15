import { useRef, useCallback, useEffect } from 'react';
import { AUDIO_PATHS } from '../data/content';

// Global registry to enforce "never overlap two audio tracks"
const activeAudios: Set<HTMLAudioElement> = new Set();

// --- AMBIENT AUDIO MANAGER ---
class AmbientManager {
  audio: HTMLAudioElement | null = null;
  isMutedByUser: boolean = false;
  isPlaying: boolean = false;
  fadeInterval: ReturnType<typeof setInterval> | null = null;
  targetVolume: number = 0.25;

  init() {
    if (this.audio) return;
    this.audio = new Audio(AUDIO_PATHS.ambientLoop);
    this.audio.loop = true;
    this.audio.volume = this.targetVolume;
  }

  play() {
    if (!this.audio) this.init();
    if (this.isMutedByUser || activeAudios.size > 0) return;
    
    this.isPlaying = true;
    this.audio?.play().catch(e => console.warn("Ambient play blocked:", e));
    this.fadeIn();
  }

  pause() {
    this.isPlaying = false;
    this.fadeOut();
  }

  toggleMute() {
    this.isMutedByUser = !this.isMutedByUser;
    if (this.isMutedByUser) {
      this.pause();
    } else if (activeAudios.size === 0) {
      this.play();
    }
  }

  fadeIn() {
    if (!this.audio) return;
    if (this.fadeInterval) clearInterval(this.fadeInterval);
    
    this.audio.volume = 0;
    let vol = 0;
    this.fadeInterval = setInterval(() => {
      vol += 0.01;
      if (vol >= this.targetVolume) {
        if (this.audio) this.audio.volume = this.targetVolume;
        if (this.fadeInterval) clearInterval(this.fadeInterval);
      } else {
        if (this.audio) this.audio.volume = vol;
      }
    }, 50);
  }

  fadeOut() {
    if (!this.audio) return;
    if (this.fadeInterval) clearInterval(this.fadeInterval);
    
    let vol = this.audio.volume;
    this.fadeInterval = setInterval(() => {
      vol -= 0.01;
      if (vol <= 0) {
        if (this.audio) {
          this.audio.volume = 0;
          this.audio.pause();
        }
        if (this.fadeInterval) clearInterval(this.fadeInterval);
      } else {
        if (this.audio) this.audio.volume = vol;
      }
    }, 50);
  }
}

export const ambientAudio = new AmbientManager();
// ------------------------------

export function stopAllAudio() {
  activeAudios.forEach((audio) => {
    audio.pause();
    audio.currentTime = 0;
  });
  activeAudios.clear();
  ambientAudio.play();
}

export function useAudioController() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const play = useCallback((src: string, options?: { loop?: boolean; volume?: number }) => {
    stopAllAudio();
    ambientAudio.pause(); // Auto-duck ambient music

    const audio = new Audio(src);
    audio.loop = options?.loop ?? false;
    audio.volume = options?.volume ?? 0.7;
    audioRef.current = audio;
    activeAudios.add(audio);

    audio.addEventListener('ended', () => {
      activeAudios.delete(audio);
      if (audioRef.current === audio) {
        audioRef.current = null;
      }
      if (activeAudios.size === 0) {
        ambientAudio.play();
      }
    });

    audio.play().catch((err) => {
      console.warn('Audio play blocked by browser policy:', err);
    });

    return audio;
  }, []);

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      activeAudios.delete(audioRef.current);
      audioRef.current = null;
      
      if (activeAudios.size === 0) {
        ambientAudio.play();
      }
    }
  }, []);

  const fadeOut = useCallback((duration: number = 1000) => {
    const audio = audioRef.current;
    if (!audio) return;

    const startVolume = audio.volume;
    const steps = 20;
    const stepDuration = duration / steps;
    const volumeStep = startVolume / steps;
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      audio.volume = Math.max(0, startVolume - volumeStep * currentStep);
      if (currentStep >= steps) {
        clearInterval(interval);
        audio.pause();
        audio.currentTime = 0;
        audio.volume = startVolume;
        activeAudios.delete(audio);
        if (audioRef.current === audio) {
          audioRef.current = null;
        }
        if (activeAudios.size === 0) {
          ambientAudio.play();
        }
      }
    }, stepDuration);
  }, []);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        activeAudios.delete(audioRef.current);
        audioRef.current = null;
      }
    };
  }, []);

  return { play, stop, fadeOut, audioRef, stopAllAudio };
}
