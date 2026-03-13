export const ONE_MONTH_MS = 30 * 24 * 60 * 60 * 1000;

/**
 * Returns true if the timestamp is older than 30 days
 */
export const isInactive = (lastSeenMs) =>
  (Date.now() - (lastSeenMs || 0)) > ONE_MONTH_MS;

/**
 * Days since last seen
 */
export const daysSince = (lastSeenMs) =>
  Math.floor((Date.now() - (lastSeenMs || 0)) / (1000 * 60 * 60 * 24));
