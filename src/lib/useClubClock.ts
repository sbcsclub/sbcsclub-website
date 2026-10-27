import { useEffect, useState } from "react";
import { clubClock, type ClubClock } from "./meetings";

/**
 * Current New York date/hour, read in the browser after the page loads and refreshed every minute.
 * Returns null during the static render so a stale build never shows a past meeting as "next".
 */
export function useClubClock(): ClubClock | null {
  const [clock, setClock] = useState<ClubClock | null>(null);

  useEffect(() => {
    const update = () => setClock(clubClock());
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);

  return clock;
}
