"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LuMail, LuCopy, LuCheck } from "react-icons/lu";
import { EMAIL, gmail, outlook } from "../data";

export default function MailMenu({
  subject = "",
  body = "",
  className = "btn primary",
  label = "Email me",
  icon = true,
}) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const args = { subject, body };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {}
  };

  return (
    <div className="mailmenu" ref={ref}>
      <button
        type="button"
        className={className}
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        {icon && <LuMail size={15} aria-hidden />} {label}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mailmenu-pop"
            role="menu"
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.16 }}
          >
            <a role="menuitem" href={gmail(args)} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
              Gmail
            </a>
            <a role="menuitem" href={outlook(args)} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
              Outlook
            </a>
            <button role="menuitem" type="button" onClick={copy}>
              {copied ? (
                <>
                  <LuCheck size={13} aria-hidden /> Copied {EMAIL}
                </>
              ) : (
                <>
                  <LuCopy size={13} aria-hidden /> Copy address
                </>
              )}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
