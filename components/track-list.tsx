"use client";

import Image from "next/image";
import { Play, Clock } from "lucide-react";
import type { PlaylistTrackItem } from "@/lib/spotify";
import { formatDuration } from "@/lib/spotify";
import { useState } from "react";

interface TrackListProps {
  tracks: PlaylistTrackItem[];
}

export function TrackList({ tracks }: TrackListProps) {
  const [hoveredTrack, setHoveredTrack] = useState<string | null>(null);

  if (!tracks || tracks.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No tracks available at the moment.</p>
      </div>
    );
  }

  return (
    <div className="space-y-0.5">
      {/* Header */}
      <div className="grid grid-cols-[auto_1fr_auto] md:grid-cols-[auto_1fr_1fr_auto] gap-4 px-4 py-3 text-xs uppercase tracking-wider text-muted-foreground border-b border-border/50">
        <span className="w-8 text-center">#</span>
        <span>Title</span>
        <span className="hidden md:block">Album</span>
        <span className="w-16 text-right flex items-center justify-end">
          <Clock className="w-4 h-4" />
        </span>
      </div>

      {/* Tracks */}
      {tracks.map((item, index) => {
        const track = item.track;
        if (!track) return null;

        return (
          <a
            key={`${track.id}-${index}`}
            href={track.external_urls.spotify}
            target="_blank"
            rel="noopener noreferrer"
            className="grid grid-cols-[auto_1fr_auto] md:grid-cols-[auto_1fr_1fr_auto] gap-4 px-4 py-3 items-center hover:bg-primary/5 rounded-lg transition-all group"
            onMouseEnter={() => setHoveredTrack(track.id)}
            onMouseLeave={() => setHoveredTrack(null)}
          >
            {/* Track Number / Play Icon */}
            <div className="w-8 text-center">
              {hoveredTrack === track.id ? (
                <Play className="w-4 h-4 text-primary mx-auto" fill="currentColor" />
              ) : (
                <span className="text-muted-foreground text-sm font-medium">
                  {index + 1}
                </span>
              )}
            </div>

            {/* Track Info */}
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative w-12 h-12 shrink-0 rounded-md overflow-hidden shadow-lg">
                {track.album.images[0] && (
                  <Image
                    src={track.album.images[0].url || "/placeholder.svg"}
                    alt={track.album.name}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                )}
              </div>
              <div className="min-w-0">
                <p className="font-medium truncate group-hover:text-primary transition-colors">
                  {track.name}
                </p>
                <p className="text-sm text-muted-foreground truncate">
                  {track.artists.map((a) => a.name).join(", ")}
                </p>
              </div>
            </div>

            {/* Album */}
            <p className="text-sm text-muted-foreground truncate hidden md:block group-hover:text-muted-foreground/80">
              {track.album.name}
            </p>

            {/* Duration */}
            <span className="text-sm text-muted-foreground w-16 text-right tabular-nums">
              {formatDuration(track.duration_ms)}
            </span>
          </a>
        );
      })}
    </div>
  );
}
