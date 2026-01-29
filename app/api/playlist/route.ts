import { NextResponse } from 'next/server';
import { getPlaylist, PLAYLIST_ID } from '@/lib/spotify';

// GET /api/playlist - Returns playlist data for client-side refresh
export async function GET() {
  try {
    const playlist = await getPlaylist(PLAYLIST_ID);
    
    if (!playlist) {
      return NextResponse.json(
        { error: 'Failed to fetch playlist' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      id: playlist.id,
      name: playlist.name,
      description: playlist.description,
      image: playlist.images[0]?.url,
      followers: playlist.followers.total,
      tracksCount: playlist.tracks.total,
      owner: {
        name: playlist.owner.display_name,
        url: playlist.owner.external_urls.spotify,
      },
      tracks: playlist.tracks.items.map((item, index) => ({
        position: index + 1,
        id: item.track.id,
        name: item.track.name,
        artists: item.track.artists.map(a => a.name).join(', '),
        album: item.track.album.name,
        albumImage: item.track.album.images[0]?.url,
        duration: item.track.duration_ms,
        url: item.track.external_urls.spotify,
        addedAt: item.added_at,
      })),
      url: playlist.external_urls.spotify,
    });
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch playlist data' },
      { status: 500 }
    );
  }
}
