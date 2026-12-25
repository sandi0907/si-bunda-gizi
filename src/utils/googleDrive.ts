/**
 * Helpers for detecting and converting Google Drive links into embeddable
 * preview URLs, view URLs, and direct download URLs.
 */

export function isExternalHttpUrl(url?: string | null): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  return /^https?:\/\//i.test(trimmed);
}

export function extractGoogleDriveFileId(url?: string | null): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!/drive\.google\.com|docs\.google\.com/i.test(trimmed)) {
    return null;
  }

  // Pattern 1: /file/d/<ID>/... or /d/<ID>/...
  const pathMatch = trimmed.match(/\/(?:file\/)?d\/([a-zA-Z0-9_-]{10,})/);
  if (pathMatch?.[1]) {
    return pathMatch[1];
  }

  // Pattern 2: ?id=<ID> or &id=<ID> or srcid=<ID>
  try {
    const parsed = new URL(trimmed);
    const idParam = parsed.searchParams.get('id') || parsed.searchParams.get('srcid');
    if (idParam && /^[a-zA-Z0-9_-]{10,}$/.test(idParam)) {
      return idParam;
    }
  } catch {
    const queryMatch = trimmed.match(/[?&](?:src)?id=([a-zA-Z0-9_-]{10,})/);
    if (queryMatch?.[1]) {
      return queryMatch[1];
    }
  }

  return null;
}

export function isGoogleDriveUrl(url?: string | null): boolean {
  return !!extractGoogleDriveFileId(url);
}

export function getGoogleDrivePreviewUrl(url?: string | null): string | null {
  const id = extractGoogleDriveFileId(url);
  if (!id) return null;
  return `https://drive.google.com/file/d/${id}/preview`;
}

export function getGoogleDriveViewUrl(url?: string | null): string | null {
  const id = extractGoogleDriveFileId(url);
  if (!id) return null;
  return `https://drive.google.com/file/d/${id}/view`;
}

export function getGoogleDriveDownloadUrl(url?: string | null): string | null {
  const id = extractGoogleDriveFileId(url);
  if (!id) return null;
  return `https://drive.google.com/uc?export=download&id=${id}`;
}
