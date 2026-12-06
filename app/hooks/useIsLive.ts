import { useEffect, useState } from "react";

function isLiveNow() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Stockholm",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());

  const get = (type: string) => parts.find((p) => p.type === type)?.value;
  const minutes = Number(get("hour")) * 60 + Number(get("minute"));

  return get("weekday") === "Sun" && minutes >= 11 * 60 && minutes < 13 * 60;
}

export function useIsLive() {
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    setIsLive(isLiveNow());
    const id = setInterval(() => setIsLive(isLiveNow()), 30_000);
    return () => clearInterval(id);
  }, []);

  return isLive;
}
