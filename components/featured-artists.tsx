import Image from "next/image";
import type { PlaylistTrackItem } from "@/lib/spotify";

interface FeaturedArtistsProps {
  tracks: PlaylistTrackItem[];
}

interface ArtistCount {
  name: string;
  count: number;
  image: string | null;
}

export function FeaturedArtists({ tracks }: FeaturedArtistsProps) {
  // Count artist appearances and get their images from track album art
  const artistMap = new Map<string, ArtistCount>();
  
  for (const item of tracks) {
    if (!item.track) continue;
    for (const artist of item.track.artists) {
      const existing = artistMap.get(artist.name);
      if (existing) {
        existing.count++;
      } else {
        artistMap.set(artist.name, {
          name: artist.name,
          count: 1,
          image: item.track.album.images[0]?.url || null,
        });
      }
    }
  }

  // Get top 8 artists by appearance count
  const topArtists = Array.from(artistMap.values())
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

  if (topArtists.length === 0) return null;

  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-serif text-2xl md:text-3xl font-semibold mb-2 text-center">
            Featured <span className="text-primary">Artists</span>
          </h2>
          <p className="text-muted-foreground text-center mb-10">
            The hottest Afrobeat artists on the playlist right now
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {topArtists.map((artist) => (
              <div
                key={artist.name}
                className="group flex flex-col items-center text-center"
              >
                <div className="relative w-16 h-16 md:w-20 md:h-20 mb-3 rounded-full overflow-hidden bg-secondary ring-2 ring-transparent group-hover:ring-primary/50 transition-all">
                  {artist.image ? (
                    <Image
                      src={artist.image || "/placeholder.svg"}
                      alt={artist.name}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  ) : (
                    <div className="w-full h-full bg-primary/10 flex items-center justify-center">
                      <span className="text-2xl font-bold text-primary/50">
                        {artist.name.charAt(0)}
                      </span>
                    </div>
                  )}
                </div>
                <p className="text-sm font-medium truncate w-full group-hover:text-primary transition-colors">
                  {artist.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {artist.count} {artist.count === 1 ? "track" : "tracks"}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
