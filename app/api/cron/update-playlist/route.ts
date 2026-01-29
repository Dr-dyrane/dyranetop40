import { NextResponse } from 'next/server';
import { fetchSpotifyApi } from '@/lib/spotify-auth';
import { PLAYLIST_ID } from '@/lib/spotify';

// Vercel Cron Job - runs every Friday at 9:00 AM UTC
// Configured in vercel.json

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

// Afrobeat-related search terms to find trending tracks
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

export async function GET(request: Request) {
  // Verify the request is from Vercel Cron
  const authHeader = request.headers.get('authorization');
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    console.log('[Dyrane Top 40] Starting weekly playlist update...');

    // Step 1: Search for trending Afrobeat tracks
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
        console.error(`[Dyrane Top 40] Search failed for "${term}":`, error);
      }
    }

    console.log(`[Dyrane Top 40] Found ${allTracks.length} unique tracks`);

    // Step 2: Sort by popularity and take top 40
    const top40 = allTracks
      .sort((a, b) => b.popularity - a.popularity)
      .slice(0, 40);

    console.log('[Dyrane Top 40] Top 40 selected:', top40.map(t => `${t.name} (${t.popularity})`).join(', '));

    // Step 3: Get current playlist tracks
    const playlistId = process.env.SPOTIFY_PLAYLIST_ID || PLAYLIST_ID;
    const currentTracks = await fetchSpotifyApi<PlaylistTracksResponse>(
      `playlists/${playlistId}/tracks?fields=items(track(uri))`
    );

    // Step 4: Clear the playlist (remove all tracks)
    if (currentTracks.items.length > 0) {
      const tracksToRemove = currentTracks.items.map(item => ({
        uri: item.track.uri,
      }));

      // Spotify allows removing 100 tracks at a time
      for (let i = 0; i < tracksToRemove.length; i += 100) {
        const batch = tracksToRemove.slice(i, i + 100);
        await fetchSpotifyApi(
          `playlists/${playlistId}/tracks`,
          'DELETE',
          { tracks: batch } as unknown as Record<string, unknown>
        );
      }
      console.log(`[Dyrane Top 40] Removed ${currentTracks.items.length} old tracks`);
    }

    // Step 5: Add the new top 40 tracks
    const trackUris = top40.map(track => `spotify:track:${track.id}`);
    await fetchSpotifyApi(
      `playlists/${playlistId}/tracks`,
      'POST',
      { uris: trackUris } as unknown as Record<string, unknown>
    );

    console.log('[Dyrane Top 40] Added 40 new tracks');

    // Step 6: Update playlist description with timestamp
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
      updatedAt: now.toISOString(),
    });

  } catch (error) {
    console.error('[Dyrane Top 40] Update failed:', error);
    return NextResponse.json(
      { error: 'Failed to update playlist', details: String(error) },
      { status: 500 }
    );
  }
}
