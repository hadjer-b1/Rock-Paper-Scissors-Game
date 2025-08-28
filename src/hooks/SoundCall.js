// hooks/SoundCall.js
import { useRef } from "react";

const useSound = (soundFile) => {
  const audioRef = useRef(new Audio(soundFile));

  const play = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0; // reset playback
      audioRef.current.volume = 0.3;
      audioRef.current.play().catch((err) => {
        console.log("Sound blocked until user interaction", err);
      });
    }
  };

  return play;
};

export default useSound;
