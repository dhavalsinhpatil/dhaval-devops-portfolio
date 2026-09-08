"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const BASE = 4;
const KEY = "dp_watch_tabs";
const TTL = 9000;
const BEAT = 3000;

function readTabs() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}
function writeTabs(obj) {
  try {
    localStorage.setItem(KEY, JSON.stringify(obj));
  } catch {}
}

export default function Watchers() {
  const idRef = useRef(
    typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID()
      : String(Math.random())
  );
  const [count, setCount] = useState(BASE + 1);

  useEffect(() => {
    const id = idRef.current;

    const recompute = () => {
      const now = Date.now();
      const tabs = readTabs();
      let live = 0;
      const kept = {};
      for (const [k, t] of Object.entries(tabs)) {
        if (now - t < TTL) {
          kept[k] = t;
          live++;
        }
      }
      if (Object.keys(kept).length !== Object.keys(tabs).length) writeTabs(kept);
      setCount(BASE + Math.max(live, 1));
    };

    const beat = () => {
      const tabs = readTabs();
      tabs[id] = Date.now();
      writeTabs(tabs);
      recompute();
    };

    beat();
    const iv = setInterval(beat, BEAT);
    const onStorage = (e) => {
      if (e.key === KEY) recompute();
    };
    const leave = () => {
      const tabs = readTabs();
      delete tabs[id];
      writeTabs(tabs);
    };
    window.addEventListener("storage", onStorage);
    window.addEventListener("pagehide", leave);
    window.addEventListener("beforeunload", leave);
    return () => {
      clearInterval(iv);
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("pagehide", leave);
      window.removeEventListener("beforeunload", leave);
      leave();
    };
  }, []);

  return (
    <div className="watchers" aria-live="polite">
      <span className="watchers-dot" />
      <span className="watchers-txt">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.b
            key={count}
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -8, opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            {count}
          </motion.b>
        </AnimatePresence>{" "}
        people watching now
      </span>
    </div>
  );
}
