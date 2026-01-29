import { HeroSection } from "@/components/hero-section";
import { TrackList } from "@/components/track-list";
import { PlaylistEmbed } from "@/components/playlist-embed";
import { FeaturedArtists } from "@/components/featured-artists";
import { EmailSignup } from "@/components/email-signup";
import { AutopilotStatus } from "@/components/autopilot-status";
import { Footer } from "@/components/footer";
import { getPlaylist, PLAYLIST_ID } from "@/lib/spotify";
import { Button } from "@/components/ui/button";
import { ExternalLink, Headphones, Settings } from "lucide-react";
import Link from "next/link";

export default async function Home() {
  const playlist = await getPlaylist();
  const tracks = playlist?.tracks.items || [];

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section with Playlist Data */}
      <HeroSection playlist={playlist} />

      {/* Featured Artists */}
      <FeaturedArtists tracks={tracks} />

      {/* Spotify Embed Section */}
      <section className="py-12 md:py-16 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
              <div>
                <h2 className="font-serif text-2xl md:text-3xl font-semibold">
                  Listen <span className="text-primary">Now</span>
                </h2>
                <p className="text-muted-foreground mt-1">
                  Press play and vibe to the best Afrobeat tracks
                </p>
              </div>
              <Button asChild variant="outline" className="gap-2 bg-transparent">
                <a
                  href={`https://open.spotify.com/playlist/${PLAYLIST_ID}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open in Spotify
                  <ExternalLink className="w-4 h-4" />
                </a>
              </Button>
            </div>
            <PlaylistEmbed playlistId={PLAYLIST_ID} height={400} />
          </div>
        </div>
      </section>

      {/* Email Signup */}
      <EmailSignup />

      {/* Autopilot Status */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-2xl md:text-3xl font-semibold">
                Always <span className="text-primary">Fresh</span>
              </h2>
              <Link 
                href="/setup" 
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Settings className="h-4 w-4" />
                Setup Guide
              </Link>
            </div>
            <AutopilotStatus 
              lastUpdated={tracks[0]?.added_at} 
              isConfigured={!!process.env.SPOTIFY_REFRESH_TOKEN}
            />
          </div>
        </div>
      </section>

      {/* Track List Section */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-2">
                <Headphones className="w-6 h-6 text-primary" />
                <h2 className="font-serif text-2xl md:text-3xl font-semibold">
                  Full <span className="text-primary">Tracklist</span>
                </h2>
              </div>
              <p className="text-muted-foreground">
                All {tracks.length} tracks in the playlist. Click any track to play on Spotify.
              </p>
            </div>

            {/* Track listing */}
            <div className="bg-card rounded-xl border border-border/50 overflow-hidden shadow-xl shadow-black/20">
              <TrackList tracks={tracks} />
            </div>

            {/* CTA */}
            {tracks.length > 0 && (
              <div className="mt-10 text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
                  <span className="text-sm text-primary">Updated every Friday</span>
                </div>
                <p className="text-muted-foreground mb-6 text-lg">
                  Follow the playlist to never miss the latest Afrobeat bangers
                </p>
                <Button asChild size="lg" className="gap-2 px-8">
                  <a
                    href={`https://open.spotify.com/playlist/${PLAYLIST_ID}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                    </svg>
                    Follow on Spotify
                  </a>
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
