import Image from "next/image";
import { Users, Music, Clock, Share2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { SpotifyPlaylist } from "@/lib/spotify";
import { formatFollowers, getTotalDuration } from "@/lib/spotify";
import { ShareButtons } from "./share-buttons";

interface HeroSectionProps {
  playlist: SpotifyPlaylist | null;
}

export function HeroSection({ playlist }: HeroSectionProps) {
  const followers = playlist?.followers.total || 0;
  const trackCount = playlist?.tracks.total || 40;
  const totalDuration = playlist ? getTotalDuration(playlist.tracks.items) : "2 hr 30 min";
  const coverImage = playlist?.images[0]?.url;
  const playlistUrl = playlist?.external_urls.spotify || `https://open.spotify.com/playlist/0pcWjkWSCyyftueBw4wEHs`;

  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative">
        <div className="max-w-5xl mx-auto">
          {/* Exclusive Badge */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Premium Afrobeat Collection</span>
            </div>
          </div>

          {/* Main Hero Content */}
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            {/* Playlist Cover */}
            <div className="relative shrink-0">
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden shadow-2xl shadow-primary/20">
                {coverImage ? (
                  <Image
                    src={coverImage || "/placeholder.svg"}
                    alt="Dyrane Top 40 Playlist Cover"
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 768px) 256px, 320px"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center">
                    <Music className="w-24 h-24 text-primary/50" />
                  </div>
                )}
              </div>
              {/* Glow effect */}
              <div className="absolute -inset-4 bg-primary/20 rounded-3xl blur-2xl -z-10" />
            </div>

            {/* Content */}
            <div className="flex-1 text-center lg:text-left">
              {/* Curator */}
              <p className="text-sm text-muted-foreground mb-2">
                Curated by <span className="text-primary font-medium">{playlist?.owner.display_name || "Dyrane"}</span>
              </p>

              {/* Title */}
              <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4">
                <span className="text-primary">Dyrane</span>{" "}
                <span className="text-foreground">Top 40</span>
              </h1>

              {/* Description */}
              <p className="text-lg md:text-xl text-muted-foreground mb-6 text-pretty max-w-xl mx-auto lg:mx-0">
                {playlist?.description || "The ultimate Afrobeat playlist. 40 tracks of pure African rhythms, updated every Friday with the hottest tracks."}
              </p>

              {/* Stats */}
              <div className="flex items-center justify-center lg:justify-start gap-6 mb-8">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  <div>
                    <span className="text-xl font-bold text-foreground">{formatFollowers(followers)}</span>
                    <span className="text-muted-foreground ml-1 text-sm">followers</span>
                  </div>
                </div>
                <div className="w-px h-8 bg-border" />
                <div className="flex items-center gap-2">
                  <Music className="w-5 h-5 text-primary" />
                  <div>
                    <span className="text-xl font-bold text-foreground">{trackCount}</span>
                    <span className="text-muted-foreground ml-1 text-sm">tracks</span>
                  </div>
                </div>
                <div className="w-px h-8 bg-border hidden sm:block" />
                <div className="items-center gap-2 hidden sm:flex">
                  <Clock className="w-5 h-5 text-primary" />
                  <div>
                    <span className="text-xl font-bold text-foreground">{totalDuration}</span>
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <Button asChild size="lg" className="w-full sm:w-auto gap-2 text-base px-8">
                  <a
                    href={playlistUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                    </svg>
                    Follow on Spotify
                  </a>
                </Button>
                <ShareButtons playlistUrl={playlistUrl} playlistName="Dyrane Top 40" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
