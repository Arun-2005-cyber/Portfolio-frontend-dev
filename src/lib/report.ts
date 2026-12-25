/** One place to forward errors to a monitoring service (Sentry, LogRocket, ...). */
export function reportError(error: unknown, context?: string): void {
  console.error(`[portfolio]${context ? ` ${context}` : ''}`, error);
}

export function describeError(error: unknown): string {
  if (error instanceof Error) return `${error.name}: ${error.message}`;
  return String(error);
}

/** True when a lazy route failed to download (offline, or a new deploy removed the old file). */
export function isChunkError(error: unknown): boolean {
  const text = error instanceof Error ? `${error.name} ${error.message}` : String(error);
  return /ChunkLoadError|Loading chunk|dynamically imported module|Failed to fetch dynamically|Importing a module script failed/i.test(text);
}
