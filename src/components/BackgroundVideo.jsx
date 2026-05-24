import React, { useState } from 'react';

export default function BackgroundVideo({ src, poster, className = '' }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`bg-video-wrap ${className} ${failed ? 'fallback' : ''}`}>
      {!failed && (
        <video
          className="bg-video"
          src={src}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}