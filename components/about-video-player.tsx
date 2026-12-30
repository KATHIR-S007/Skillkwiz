"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";

interface AboutVideoPlayerProps {
  src: string;
  previewTime?: number;
}

export default function AboutVideoPlayer({
  src,
  previewTime = 2,
}: AboutVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handlePlayClick = async () => {
    const video = videoRef.current;
    if (!video) return;

    try {
      if (!hasStarted) {
        video.currentTime = 0;
        setHasStarted(true);
      }
      await video.play();
      setIsPlaying(true);
    } catch {
      setHasError(true);
    }
  };

  return (
    <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-[#001f4d] shadow-lg group">
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        controls={hasStarted}
        preload="metadata"
        playsInline
        onPlay={() => {
          setIsPlaying(true);
          setHasStarted(true);
        }}
        onPause={() => setIsPlaying(false)}
        onEnded={() => {
          setIsPlaying(false);
          setHasStarted(false);
        }}
        onError={() => setHasError(true)}
      >
        <source src={`${src}#t=${previewTime}`} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {!isPlaying && !hasStarted && !hasError && (
        <button
          type="button"
          onClick={handlePlayClick}
          aria-label="Play SkillKwiz video"
          className="absolute inset-0 flex items-center justify-center bg-black/15 hover:bg-black/25 transition-colors focus:outline-none"
        >
          <span className="w-20 h-20 rounded-full bg-[#00418d]/95 text-white flex items-center justify-center shadow-xl transform group-hover:scale-105 transition-transform">
            <Play className="w-9 h-9 ml-1 fill-white" />
          </span>
        </button>
      )}

      {hasError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#001f4d] text-white p-6 text-center">
          <p className="text-lg font-semibold mb-2">
            Unable to play this video
          </p>
          <p className="text-sm text-blue-100">
            Please try refreshing the page or check your browser video support.
          </p>
        </div>
      )}
    </div>
  );
}
