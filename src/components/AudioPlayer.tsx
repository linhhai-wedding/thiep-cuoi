import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { Disc3, Music, Pause, Play, VolumeX } from 'lucide-react';
import { resolveAssetUrl } from '../utils/assets';

export interface AudioPlayerHandle {
  playFromUserGesture: () => void;
}

interface AudioPlayerProps {
  musicUrl: string;
  musicTitle: string;
  visible: boolean;
}

export const AudioPlayer = forwardRef<AudioPlayerHandle, AudioPlayerProps>(
  ({ musicUrl, musicTitle, visible }, ref) => {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [hasError, setHasError] = useState(false);

    const resolvedSrc = resolveAssetUrl(musicUrl.trim());
    const hasAudioSource = Boolean(resolvedSrc) && !hasError;

    useEffect(() => {
      const audio = audioRef.current;
      if (!audio) return;

      const handlePlay = () => setIsPlaying(true);
      const handlePause = () => setIsPlaying(false);
      const handleError = () => {
        setHasError(true);
        setIsPlaying(false);
      };

      audio.addEventListener('play', handlePlay);
      audio.addEventListener('pause', handlePause);
      audio.addEventListener('error', handleError);

      return () => {
        audio.removeEventListener('play', handlePlay);
        audio.removeEventListener('pause', handlePause);
        audio.removeEventListener('error', handleError);
      };
    }, [resolvedSrc]);

    useImperativeHandle(ref, () => ({
      playFromUserGesture() {
        const audio = audioRef.current;
        if (!audio || !resolvedSrc || hasError) return;
        // Called synchronously inside the "Mở thiệp" click handler so mobile Safari/Chrome allow playback
        const playPromise = audio.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            setIsPlaying(false);
          });
        }
      },
    }));

    const togglePlay = () => {
      const audio = audioRef.current;
      if (!audio || !hasAudioSource) return;

      if (audio.paused) {
        audio.play().catch(() => setIsPlaying(false));
      } else {
        audio.pause();
      }
    };

    return (
      <>
        {resolvedSrc ? (
          <audio ref={audioRef} src={resolvedSrc} loop preload="metadata" />
        ) : null}

        {visible && (
          <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2">
            {hasAudioSource ? (
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Tạm dừng nhạc nền' : 'Phát nhạc nền'}
                title={musicTitle}
                className="group flex items-center gap-2 rounded-full border border-gold/60 bg-burgundy/95 px-3.5 py-2 text-paper shadow-lg backdrop-blur-sm transition hover:bg-burgundy-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <span className={`inline-flex ${isPlaying ? 'animate-spin-slow' : ''}`}>
                  <Disc3 className="h-4 w-4 text-gold-light" />
                </span>
                <span className="hidden max-w-[140px] truncate text-xs font-medium tracking-wide sm:inline">
                  {isPlaying ? 'Đang phát nhạc' : 'Bật nhạc nền'}
                </span>
                {isPlaying ? (
                  <Pause className="h-3.5 w-3.5 text-paper/90" />
                ) : (
                  <Play className="h-3.5 w-3.5 text-paper/90" />
                )}
              </button>
            ) : (
              <div
                className="flex items-center gap-1.5 rounded-full border border-burgundy/25 bg-paper/90 px-3 py-1.5 text-[11px] font-medium text-burgundy/70 shadow-sm backdrop-blur-sm"
                title="Chưa cấu hình file nhạc nền ([PENDING] public/assets/audio/bgm.mp3)"
              >
                {hasError ? (
                  <VolumeX className="h-3.5 w-3.5 text-burgundy/60" />
                ) : (
                  <Music className="h-3.5 w-3.5 text-burgundy/60" />
                )}
                <span>Nhạc nền: Pending</span>
              </div>
            )}
          </div>
        )}
      </>
    );
  },
);

AudioPlayer.displayName = 'AudioPlayer';
