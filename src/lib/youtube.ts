export interface YouTubeVideo {
  id: string;
  vertical: boolean;
}

const idPatterns = [
  /youtu\.be\/([\w-]{11})/,
  /[?&]v=([\w-]{11})/,
  /youtube(?:-nocookie)?\.com\/(?:embed|shorts|live)\/([\w-]{11})/,
];

export function parseYouTube(url: string | null): YouTubeVideo | undefined {
  if (!url) return undefined;

  for (const pattern of idPatterns) {
    const id = url.match(pattern)?.[1];
    if (id) return { id, vertical: url.includes('/shorts/') };
  }

  throw new Error(`Enlace de YouTube no válido: ${url}`);
}

export function youtubeEmbedUrl(id: string): string {
  const params = new URLSearchParams({ autoplay: '1', mute: '1', playsinline: '1', rel: '0' });
  return `https://www.youtube-nocookie.com/embed/${id}?${params}`;
}
