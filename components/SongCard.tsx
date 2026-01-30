// components/song-card.tsx
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { Song } from '@/lib/api';

interface SongCardProps {
  song: Song;
  onPlay: (song: Song) => void;
}

export const SongCard: React.FC<SongCardProps> = ({ song, onPlay }) => {
  return (
    <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => onPlay(song)}>
    
      <CardContent className="p-4">
        <Image src={song.album.cover_medium} alt={song.title} width={200} height={200} className="rounded-md w-full aspect-square" />
        <h3 className="mt-2 font-semibold truncate">{song.title}</h3>
        <p className="text-sm text-gray-500">{song.artist.name}</p>
        <p className="text-xs text-gray-400">{Math.floor(song.duration / 60)}:{song.duration % 60}</p>
      </CardContent>
    </Card>
  );
};
