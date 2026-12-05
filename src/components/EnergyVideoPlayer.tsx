import React from 'react';
import { Film } from 'lucide-react';

export const VIDEO_URL =
  'https://res.cloudinary.com/xgwzhes9/video/upload/v1796499902/videoplayback.mp4';

export const EnergyVideoPlayer: React.FC = () => {
  return (
    <div className="arcade-card rounded-2xl bg-white p-5 sm:p-6 space-y-4">
      <div className="flex items-center gap-3">
        <span className="w-10 h-10 rounded-xl border-2 border-slate-900 bg-yellow-400 text-slate-950 flex items-center justify-center shrink-0">
          <Film className="w-5 h-5" />
        </span>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-sky-700">
            Video Pembelajaran
          </p>
          <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
            Energi dan Perubahannya
          </h3>
        </div>
      </div>

      <div className="aspect-video w-full rounded-xl overflow-hidden bg-black border-2 border-slate-900">
        <video
          src={VIDEO_URL}
          controls
          playsInline
          preload="metadata"
          className="w-full h-full object-contain bg-black"
        >
          Browser kamu belum mendukung pemutar video HTML5.
        </video>
      </div>
    </div>
  );
};

