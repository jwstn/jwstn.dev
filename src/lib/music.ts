export interface MusicArtist {
  readonly name: string;
  readonly playcount: string;
  readonly url: string;
  readonly artworkUrl?: string;
}

export interface MusicTrack {
  readonly name: string;
  readonly artist: string;
  readonly album?: string;
  readonly url: string;
  readonly nowPlaying: boolean;
  readonly playedAt?: string;
  readonly artworkUrl?: string;
}

const LASTFM_PLACEHOLDER = "2a96cbd8b46e442fc41c2b86b821562f";

export function largestArtworkUrl(images: ReadonlyArray<{ "#text": string }> | undefined): string | undefined {
  const url = [...(images ?? [])].reverse().find((image) => image["#text"])?.["#text"];
  return url && !url.includes(LASTFM_PLACEHOLDER) ? url : undefined;
}

export interface MusicResult {
  readonly status: "live" | "stale" | "unavailable";
  readonly configured: boolean;
  readonly username: string;
  readonly artists: ReadonlyArray<MusicArtist>;
  readonly tracks: ReadonlyArray<MusicTrack>;
}
