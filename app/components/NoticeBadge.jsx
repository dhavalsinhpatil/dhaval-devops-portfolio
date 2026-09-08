"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LuX } from "react-icons/lu";
import MailMenu from "./MailMenu";
import { PROFILE } from "../data";

export default function NoticeBadge() {
  const [show, setShow] = useState(false);
  const acRef = useRef(null);

  // lazily create / resume an AudioContext on the first user gesture,
  // so the notification chime is allowed to play by the browser
  useEffect(() => {
    const arm = () => {
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        if (!acRef.current) acRef.current = new Ctx();
        if (acRef.current.state === "suspended") acRef.current.resume();
      } catch {}
    };
    const opts = { once: true, passive: true };
    window.addEventListener("pointerdown", arm, opts);
    window.addEventListener("keydown", arm, opts);
    window.addEventListener("scroll", arm, opts);
    window.addEventListener("touchstart", arm, opts);
    return () => {
      window.removeEventListener("pointerdown", arm);
      window.removeEventListener("keydown", arm);
      window.removeEventListener("scroll", arm);
      window.removeEventListener("touchstart", arm);
    };
  }, []);

  const chime = () => {
    const ac = acRef.current;
    if (!ac || ac.state !== "running") return;
    const now = ac.currentTime;
    const blip = (freq, t0, dur = 0.12) => {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + t0);
      gain.gain.setValueAtTime(0.0001, now + t0);
      gain.gain.exponentialRampToValueAtTime(0.13, now + t0 + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + t0 + dur);
      osc.connect(gain).connect(ac.destination);
      osc.start(now + t0);
      osc.stop(now + t0 + dur + 0.02);
    };
    blip(880, 0);
    blip(1320, 0.1);
  };

  useEffect(() => {
    const t = setTimeout(() => {
      setShow(true);
      chime();
      if (navigator.vibrate) {
        try {
          navigator.vibrate(30);
        } catch {}
      }
    }, 5000);
    return () => clearTimeout(t);
  }, []);

  const close = () => setShow(false);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="notice"
          initial={{ opacity: 0, y: 24, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.94 }}
          transition={{ type: "spring", stiffness: 380, damping: 26 }}
          role="status"
        >
          <span className="notice-dot" />
          <div className="notice-body">
            <b>{PROFILE.name.split(" ")[0]} — serving notice period at PwC</b>
            <span>Available to join soon.</span>
          </div>
          <MailMenu
            className="notice-cta"
            label="Contact"
            icon={false}
            subject="Role discussion — you're on notice period"
          />
          <button className="notice-x" onClick={close} aria-label="Dismiss">
            <LuX size={14} aria-hidden />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
