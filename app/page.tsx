'use client';

import { useTrendingSongs, Song } from '@/lib/api';
import { SongCard } from '@/components/SongCard';
import { usePlayerStore } from '@/lib/playerStore';
import { Skeleton } from '@/components/ui/skeleton';


export default function HomePage() {
  const { data: trendingSongs, isLoading, isError } = useTrendingSongs();
  const setCurrentTrack = usePlayerStore(state => state.setCurrentTrack);

  const handlePlaySong = (song: Song) => {
    setCurrentTrack(song);
  };

  if (isLoading) {
    return (
      <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 9 }).map((_, i) => (
          <Skeleton key={i} className="h-[250px] w-full" />
        ))}
      </div>
    );
  }

  if (isError) {
    return <div className="p-8 text-red-500">Failed to fetch songs.</div>;
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Trending Songs</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {trendingSongs?.map(song => (
          <SongCard key={song.id} song={song} onPlay={handlePlaySong} />
        ))}
      </div>

    </div>
  );
}
