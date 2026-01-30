'use client';

import { usePlayerStore } from '@/lib/playerStore';
import { Play, Pause, SkipBack, SkipForward } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { useState, useRef, useEffect } from 'react';

export const MusicPlayer = () => {
  const { currentTrack, isPlaying, setIsPlaying } = usePlayerStore();
  const audioRef = useRef<HTMLAudioElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (currentTrack) {
      if (audioRef.current) {
        audioRef.current.src = currentTrack.preview || "";
        audioRef.current.play();
        setIsPlaying(true);
      }
    }
  }, [currentTrack]); 

  const togglePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  if (!currentTrack) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 shadow-xl p-4 border-t border-gray-200 dark:border-gray-700">
      Music player here
      <audio
        ref={audioRef}
        onTimeUpdate={(e) => setProgress((e.currentTarget.currentTime / e.currentTarget.duration) * 100 || 0)}
        onEnded={() => setIsPlaying(false)}
      />
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Image src={currentTrack.album.cover_medium} alt="Album Art" width={50} height={50} className="rounded-md" />
          <div>
            <p className="text-sm font-semibold">{currentTrack.title}</p>
            <p className="text-xs text-gray-500">{currentTrack.artist.name}</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="icon"><SkipBack className="h-5 w-5" /></Button>
          <Button variant="ghost" size="icon" onClick={togglePlayPause}>
            {isPlaying ? <Pause className="h-5 w-5 fill-current" /> : <Play className="h-5 w-5 fill-current" />}
          </Button>
          <Button variant="ghost" size="icon"><SkipForward className="h-5 w-5" /></Button>
        </div>
        <div className="w-1/3">
            <div className="h-1 bg-gray-200 rounded-full">
                <div className="h-1 bg-blue-500 rounded-full" style={{ width: `${progress}%` }} />
            </div>
        </div>
      </div>
    </div>
  );
};
