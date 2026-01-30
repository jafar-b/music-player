import { useQuery } from "@tanstack/react-query";
require('dotenv').config();
export interface Artist {
  profile: {
    name: string;
    uri: string;
  };
  visuals?: {
    avatarImage: {
      sources: Array<{ url: string }>;
    };
  };
}

export interface Song {
  id: string;
  title: string;
  artist: {
    name: string;
  };
  album: {
    cover_medium: string;
  };
  duration: number;
  uri?: string;
  preview?: string;
}

export interface Concert {
  __typename: string;
  data: {
    artists: {
      items: Array<{ data: Artist }>;
    };
    location: {
      city: string;
      name: string;
    };
    startDateIsoString: string;
    title: string;
    uri: string;
  };
}

export interface Venue {
  __typename: string;
  data: {
    name: string;
    uri: string;
    marketing: {
      coverImage: string;
      imageMetadata: {
        artists: {
          items: Array<{ data: Artist }>;
        };
      };
    };
  };
}

export interface ConcertSection {
  __typename: string;
  concerts: Array<Concert | Venue | { concerts: Concert[] }>;
  description?: string | null;
  key?: string;
  ubiIdentifier?: string;
  uri?: string;
  isBeta?: boolean;
  paginationKey?: string;
}

export interface LiveEventsFeed {
  sections: ConcertSection[];
}

export interface ConcertResponse {
  success: boolean;
  data: {
    liveEventsFeed: LiveEventsFeed;
  };
}

export const fetchTrendingSongs = async (): Promise<Song[]> => {
  const res = await fetch(
    "https://spotify81.p.rapidapi.com/partner/concert-feed?geoHash=69y7pkxv4j7g&geonameId=3435910&from=2025-12-12&to=2025-12-30&radiusInKm=100",
    {
      method: "GET",
      mode: "no-cors",
      headers: {
        "x-rapidapi-key": process.env.RAPID_API_KEY || "f9a8d92f2cmsh96167f8d96466f1p11e509jsn6f5a207a2090", // hardcoding for testing purpose
        "Access-Control-Allow-Origin": "*",
        "x-rapidapi-host": "spotify81.p.rapidapi.com",
      },
    }
  );
  if (!res.ok) throw new Error("Network response not ok");
  const data: ConcertResponse = await res.json();
  
  const songs: Song[] = [];
  data.data?.liveEventsFeed?.sections?.forEach(section => {
    section.concerts?.forEach(item => {
      if ('data' in item && item.data) {
        const concertData = item.data as any;
        
        const artistName = 
          concertData.artists?.items?.[0]?.data?.profile?.name || 
          concertData.imageMetadata?.artists?.items?.[0]?.data?.profile?.name ||
          "Unknown Artist";
        
        const imageUrl = concertData.marketing?.coverImage || concertData.coverImage || "";
        
        const title = concertData.title || concertData.name || "Unknown Concert";
        
        songs.push({
          id: concertData.uri || `concert-${songs.length}`,
          title: title,
          artist: {
            name: artistName,
          },
          album: {
            cover_medium: imageUrl,
          },
          duration: Math.floor(Math.random() * 300) + 120, 
          uri: concertData.uri,
          preview: "", // because concert events dont have preview audio
        });
      }
    });
  });
  
  return songs;
};

export const useTrendingSongs = () => {
  return useQuery<Song[], Error>({
    queryKey: ["trendingSongs"],
    queryFn: fetchTrendingSongs,
    staleTime:5*60,
  });
};
