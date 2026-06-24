import { useState } from "react";
import { Howl } from "howler";

import song from "../assets/music.mp3";

const music = new Howl({
  src: [song],
  loop: true
});

export default function PremiumMusicPlayer() {

  const [playing, setPlaying] =
    useState(false);

  const toggle = () => {

    if (playing) {
      music.pause();
    } else {
      music.play();
    }

    setPlaying(!playing);
  };

  return (
    <div
      className="
      fixed
      bottom-5
      right-5
      glass
      p-4
      rounded-2xl
      z-50"
    >

      <p className="mb-3">
        🎵 Karuna's Theme
      </p>

      <button
        onClick={toggle}
        className="
        px-4
        py-2
        bg-pink-400
        rounded-xl"
      >
        {playing ? "Pause" : "Play"}
      </button>

    </div>
  );
}