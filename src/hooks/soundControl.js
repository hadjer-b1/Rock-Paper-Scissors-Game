import { useState, useRef } from "react";

export default function useSound(src) {
  const audioRef = useRef(new Audio(src));
  const [isMuted, setIsMuted] = useState(false);

  const play = () => {
    if (!isMuted) {
      audioRef.current.currentTime = 0;
      audioRef.current.play();
    }
  };

  const mute = () => {
    setIsMuted(!isMuted);
    audioRef.current.muted = !audioRef.current.muted; 
  };

  const setVolume = (value) => {
    audioRef.current.volume = value;  
  };

  return { play, mute, isMuted, setVolume };
}
