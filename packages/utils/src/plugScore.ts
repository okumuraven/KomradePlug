/**
 * Calculates the Plug Score for an event.
 * formula: score = (rsvps * 3 + shares * 2) / hoursOld
 * 
 * @param rsvps Number of RSVPs
 * @param shares Number of shares
 * @param createdAt Date the event was created
 * @returns The calculated plug score
 */
export const calculatePlugScore = (
  rsvps: number,
  shares: number,
  createdAt: Date
): number => {
  const now = new Date();
  const diffInMs = now.getTime() - createdAt.getTime();
  const hoursOld = Math.max(diffInMs / (1000 * 60 * 60), 1); // Minimum 1 hour to avoid division by zero or infinity

  const score = (rsvps * 3 + shares * 2) / hoursOld;
  return Math.round(score * 10) / 10; // Round to 1 decimal place
};

export const getPlugScoreState = (score: number): 'BLAZING' | 'GROWING' | 'CHILL' => {
  if (score > 80) return 'BLAZING';
  if (score > 40) return 'GROWING';
  return 'CHILL';
};
