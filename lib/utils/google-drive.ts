export function getDirectDriveLink(url: string): string {
  if (!url) return url;
  
  // If it's already a direct link or not a Google Drive link, return it as is
  if (!url.includes('drive.google.com')) {
    return url;
  }

  // Extract ID from /file/d/ID/...
  const match = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (match && match[1]) {
    return `https://drive.google.com/thumbnail?id=${match[1]}&sz=w1920`;
  }
  
  // Extract ID from ?id=ID...
  const queryMatch = url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (queryMatch && queryMatch[1]) {
    return `https://drive.google.com/thumbnail?id=${queryMatch[1]}&sz=w1920`;
  }

  return url;
}
