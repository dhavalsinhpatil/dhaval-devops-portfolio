"use client";

import { useEffect, useState } from "react";

// Removes the blurred loading overlay once the page is interactive, registers the
// offline service worker, and shows a small banner when the connection drops.
export default function Boot() {
  const [offline, setOffline] = useState(false);
  const [back, setBack] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const done = () => root.classList.add("ready");
    if (document.fonts?.ready) Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 2500))]).then(done);
    else done();

    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    setOffline(!navigator.onLine);
    let t;
    const off = () => { setBack(false); setOffline(true); };
    const on = () => {
      setOffline(false);
      setBack(true);
      clearTimeout(t);
      t = setTimeout(() => setBack(false), 2500);
    };
    window.addEventListener("offline", off);
    window.addEventListener("online", on);
    return () => {
      window.removeEventListener("offline", off);
      window.removeEventListener("online", on);
      clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    const msg = document.getElementById("boot-msg");
    const c = navigator.connection;
    if (msg && c && /(^|-)2g$/.test(c.effectiveType || "")) msg.textContent = "Slow connection — hang tight…";
  }, []);

  if (!offline && !back) return null;
  return (
    <div className={"net-banner" + (offline ? " off" : " on")} role="status" aria-live="polite">
      <i /> {offline ? "You're offline — showing saved content" : "Back online"}
    </div>
  );
}
