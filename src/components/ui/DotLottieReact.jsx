import React from "react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

const App = () => {
  const onPlay = () => {
    console.log("Animation start playing");
  };

  const onPause = () => {
    console.log("Animation paused");
  };

  const onComplete = () => {
    console.log("Animation completed");
  };

  const onFrameChange = ({ currentFrame }) => {
    console.log("Current frame: ", currentFrame);
  };

  return (
    <DotLottieReact
      src="path/to/animation.lottie"
      loop
      autoplay
      dotLottieRefCallback={(dotLottie) => {
        dotLottie.addEventListener("play", onPlay);
        dotLottie.addEventListener("pause", onPause);
        dotLottie.addEventListener("complete", onComplete);
        dotLottie.addEventListener("frame", onFrameChange);
      }}
    />
  );
};
