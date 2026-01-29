interface PlaylistEmbedProps {
  playlistId: string;
  height?: number;
}

export function PlaylistEmbed({ playlistId, height = 380 }: PlaylistEmbedProps) {
  return (
    <div className="w-full rounded-2xl overflow-hidden bg-card shadow-2xl shadow-black/30 border border-border/30">
      <iframe
        title="Spotify Playlist Embed"
        src={`https://open.spotify.com/embed/playlist/${playlistId}?utm_source=generator&theme=0`}
        width="100%"
        height={height}
        style={{ borderRadius: "16px", border: "none" }}
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
      />
    </div>
  );
}
