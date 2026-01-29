import { NextResponse } from 'next/server';
import { fetchSpotifyApi } from '@/lib/spotify-auth';
import { PLAYLIST_ID } from '@/lib/spotify';

// Manual update endpoint - protected by API key
// POST /api/playlist/update

interface SpotifyTrack {
  id: string;
  name: string;
  popularity: number;
  artists: { id: string; name: string }[];
}

interface SearchResponse {
  tracks: {
    items: SpotifyTrack[];
  };
}

interface PlaylistTracksResponse {
  items: { track: { uri: string } }[];
}

const AFROBEAT_SEARCH_TERMS = [
  'afrobeat 2026',
  'afrobeats new',
  'nigerian music 2026',
  'amapiano 2026',
  'african hits',
  'afro pop',
  'burna boy',
  'wizkid',
  'davido',
  'asake',
  'rema',
  'ayra starr',
  'ckay',
  'omah lay',
  'tems',
  'fireboy dml',
];

export async function POST(request: Request) {
  // Check for API key authentication
  const apiKey = request.headers.get('x-api-key');
  if (apiKey !== process.env.UPDATE_API_KEY) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    // Search for trending Afrobeat tracks
    const allTracks: SpotifyTrack[] = [];
    const seenIds = new Set<string>();

    for (const term of AFROBEAT_SEARCH_TERMS) {
      try {
        const searchResults = await fetchSpotifyApi<SearchResponse>(
          `search?q=${encodeURIComponent(term)}&type=track&limit=20&market=NG`
        );

        for (const track of searchResults.tracks.items) {
          if (!seenIds.has(track.id)) {
            seenIds.add(track.id);
            allTracks.push(track);
          }
        }
      } catch (error) {
        console.error(`Search failed for "${term}":`, error);
      }
    }

    // Sort by popularity and take top 40
    const top40 = allTracks
      .sort((a, b) => b.popularity - a.popularity)
      .slice(0, 40);

    // Get current playlist tracks
    const playlistId = process.env.SPOTIFY_PLAYLIST_ID || PLAYLIST_ID;
    const currentTracks = await fetchSpotifyApi<PlaylistTracksResponse>(
      `playlists/${playlistId}/tracks?fields=items(track(uri))`
    );

    // Clear the playlist
    if (currentTracks.items.length > 0) {
      const tracksToRemove = currentTracks.items.map(item => ({
        uri: item.track.uri,
      }));

      for (let i = 0; i < tracksToRemove.length; i += 100) {
        const batch = tracksToRemove.slice(i, i + 100);
        await fetchSpotifyApi(
          `playlists/${playlistId}/tracks`,
          'DELETE',
          { tracks: batch } as unknown as Record<string, unknown>
        );
      }
    }

    // Add the new top 40 tracks
    const trackUris = top40.map(track => `spotify:track:${track.id}`);
    await fetchSpotifyApi(
      `playlists/${playlistId}/tracks`,
      'POST',
      { uris: trackUris } as unknown as Record<string, unknown>
    );

    // Update playlist description
    const now = new Date();
    const description = `The hottest 40 Afrobeat tracks, updated every Friday. Last updated: ${now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}`;
    
    await fetchSpotifyApi(
      `playlists/${playlistId}`,
      'PUT',
      { description } as Record<string, unknown>
    );

    return NextResponse.json({
      success: true,
      message: 'Playlist updated successfully',
      tracksUpdated: top40.length,
      tracks: top40.map(t => ({ name: t.name, artist: t.artists[0]?.name, popularity: t.popularity })),
      updatedAt: now.toISOString(),
    });

  } catch (error) {
    console.error('Manual update failed:', error);
    return NextResponse.json(
      { error: 'Failed to update playlist', details: String(error) },
      { status: 500 }
    );
  }
}
