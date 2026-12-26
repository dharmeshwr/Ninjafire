import { useState } from "react";
import { audioAtom, isPlayingAtom } from "@/store";
import { useAtom, useStore } from "jotai";

export function useAudioManager() {
  const [audios, setAudios] = useAtom(audioAtom);
  const [isPlaying, setIsPlaying] = useAtom(isPlayingAtom);
  const store = useStore();
  const [soundEffects, setSoundEffects] = useState<
    Map<string, HTMLAudioElement>
  >(new Map());

  const loadBg = () => {
    let audio = store.get(audioAtom)["bg"];
    if (!audio) {
      audio = new Audio("/sounds/bg.mp3");
      audio.preload = "auto";
      audio.loop = true;
      audio.volume = 0.2;
      setAudios((prev) => ({ ...prev, bg: audio }));
    }
    return audio;
  };

  const playAudio = (src: string, volume = 0.5) => {
    // Stop if already playing
    if (soundEffects.has(src)) {
      const existingAudio = soundEffects.get(src)!;
      existingAudio.pause();
      existingAudio.currentTime = 0;
    }

    const audio = new Audio(src);
    audio.volume = volume;

    const bg = audios["bg"];
    if (bg && isPlaying) bg.pause();

    audio.addEventListener("ended", () => {
      // The music can be turned off while the sound plays
      if (bg && store.get(isPlayingAtom)) bg.play();
      setSoundEffects((prev) => {
        const newMap = new Map(prev);
        newMap.delete(src);
        return newMap;
      });
    });

    // Browsers refuse sound until the first click or key press on the page
    audio.play().catch(() => {});

    setSoundEffects((prev) => {
      const newMap = new Map(prev);
      newMap.set(src, audio);
      return newMap;
    });
  };

  const stopAudio = (src: string) => {
    const audio = soundEffects.get(src);
    if (audio) {
      audio.pause();
      audio.currentTime = 0;

      setSoundEffects((prev) => {
        const newMap = new Map(prev);
        newMap.delete(src);
        return newMap;
      });

      // Resume background music if no other sounds are playing
      if (soundEffects.size === 1) {
        // Will be 0 after delete
        const bg = audios["bg"];
        if (bg && isPlaying) {
          bg.play();
        }
      }
    }
  };

  const stopBg = () => {
    const bg = audios["bg"];
    if (bg) bg.pause();
  };

  const toggleBackgroundMusic = () => {
    if (isPlaying) {
      stopBg();
      setIsPlaying(false);
    } else {
      // Resolves once the music is heard, not when the click happens
      loadBg()
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  return {
    playAudio,
    stopAudio,
    stopBg,
    isPlaying,
    loadBg,
    toggleBackgroundMusic,
  };
}
