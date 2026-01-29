// Spotify API utility for Dyrane Top 40
// Note: This token expires after ~1 hour. For production, use refresh token flow.

const token = 'BQAdDQV41ffcgtEYNgcGEV4mNtRAnJ3OdivpUiW_dOKRh-xsMlFD5J5kDEonfHx2I3HL1QrDjeVzeHfa2kizEs62Xi1usl8jYzbK-nrgV6Z8c3CQDEsBSGi5Fm2P_9WsDBpRbrVHIediDMcrMEGX0LdSUfrUOXpxuNR5sJSaryfss9HV0uvDAG4UsolwN2xZVYG7kZA9Esh7p3ngU-jUzNE9GQMua0rp4FK4lc_u9dKBjpG-aVOlZT9Uu3Y1Mlq7QJcDnsCCbMgUA_uSccjGhgb73fJZ6uX7Sbfvgri1Kyx8Q7ed';

// The actual Dyrane Top 40 playlist ID
export const PLAYLIST_ID = '0pcWjkWSCyyftueBw4wEHs';

export interface SpotifyArtist {
  name: string;
  id: string;
}

export interface SpotifyAlbum {
  name: string;
  images: { url: string; height: number; width: number }[];
}

export interface SpotifyTrack {
  id: string;
  name: string;
  artists: SpotifyArtist[];
  album: SpotifyAlbum;
  duration_ms: number;
  preview_url: string | null;
  external_urls: { spotify: string };
}

export interface PlaylistTrackItem {
  added_at: string;
  track: SpotifyTrack;
}

export interface SpotifyPlaylist {
  id: string;
  name: string;
  description: string | null;
  images: { url: string; height: number | null; width: number | null }[];
  followers: { total: number };
  owner: {
    display_name: string;
    id: string;
    external_urls: { spotify: string };
  };
  tracks: {
    total: number;
    items: PlaylistTrackItem[];
  };
  external_urls: { spotify: string };
}

export async function fetchWebApi<T>(
  endpoint: string,
  method: string = 'GET',
  body?: Record<string, unknown>
): Promise<T> {
  const res = await fetch(`https://api.spotify.com/${endpoint}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    method,
    body: body ? JSON.stringify(body) : undefined,
    next: { revalidate: 3600 }, // Cache for 1 hour
  });

  if (!res.ok) {
    throw new Error(`Spotify API error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

export async function getPlaylist(playlistId: string = PLAYLIST_ID): Promise<SpotifyPlaylist | null> {
  try {
    const response = await fetchWebApi<SpotifyPlaylist>(
      `v1/playlists/${playlistId}?fields=id,name,description,images,followers,owner,tracks(total,items(added_at,track(id,name,artists,album,duration_ms,preview_url,external_urls))),external_urls`,
      'GET'
    );
    return response;
  } catch (error) {
    console.error('Failed to fetch playlist:', error);
    return null;
  }
}

export async function getTopTracks(limit: number = 40): Promise<SpotifyTrack[]> {
  try {
    const response = await fetchWebApi<{ items: SpotifyTrack[] }>(
      `v1/me/top/tracks?time_range=long_term&limit=${limit}`,
      'GET'
    );
    return response.items || [];
  } catch (error) {
    console.error('Failed to fetch top tracks:', error);
    return [];
  }
}

export function formatDuration(ms: number): string {
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

export function formatFollowers(count: number): string {
  if (count >= 1000000) {
    return `${(count / 1000000).toFixed(1)}M`;
  }
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}K`;
  }
  return count.toString();
}

export function getTotalDuration(tracks: PlaylistTrackItem[]): string {
  const totalMs = tracks.reduce((acc, item) => acc + (item.track?.duration_ms || 0), 0);
  const hours = Math.floor(totalMs / 3600000);
  const minutes = Math.floor((totalMs % 3600000) / 60000);
  if (hours > 0) {
    return `${hours} hr ${minutes} min`;
  }
  return `${minutes} min`;
}
