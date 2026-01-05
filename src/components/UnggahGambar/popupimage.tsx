"use client";
import React, { useEffect, useRef } from "react";
import Hls from "hls.js";

const ImagePopup = ({ mediaList, selectedIndex, onClose, onNext, onPrev }: any) => {
  const selectedMedia = mediaList[selectedIndex];
  const mediaSrc = selectedMedia.image_url || selectedMedia.video_url;
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (mediaSrc?.endsWith(".m3u8") && videoRef.current) {
      if (Hls.isSupported()) {
        const hls = new Hls();
        hls.loadSource(mediaSrc);
        hls.attachMedia(videoRef.current);
      } else {
        videoRef.current.src = mediaSrc;
      }
    }
  }, [mediaSrc]);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-999999">
      <div className="relative bg-white p-4 rounded-lg shadow-lg max-w-lg">
        <button className="absolute top-2 right-2 text-gray-600" onClick={onClose}>
          ✖
        </button>
        <div className="flex items-center">
          <button onClick={onPrev} disabled={selectedIndex === 0} className="p-2">
            ◀
          </button>
          <div className="w-80 h-80 flex items-center justify-center">
            {selectedMedia.image_url ? <img src={mediaSrc} alt="Selected" className="max-w-full max-h-full object-contain" /> : <video ref={videoRef} className="max-w-full max-h-full cursor-pointer" controls autoPlay />}
          </div>
          <button onClick={onNext} disabled={selectedIndex === mediaList.length - 1} className="p-2">
            ▶
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImagePopup;
