"use client";
import { useEffect, useRef, useState } from "react";

/** Mostra o aviso (.toast) do protótipo: aparece em 0,3 s e fica 1,9 s. */
export function toast(msg: string) {
  window.dispatchEvent(new CustomEvent("vx-toast", { detail: msg }));
}

export default function Toast() {
  const [msg, setMsg] = useState("");
  const [show, setShow] = useState(false);
  const t = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    const h = (e: Event) => {
      setMsg((e as CustomEvent<string>).detail);
      setShow(true);
      if (t.current) clearTimeout(t.current);
      t.current = setTimeout(() => setShow(false), 1900);
    };
    window.addEventListener("vx-toast", h);
    return () => window.removeEventListener("vx-toast", h);
  }, []);
  return <div className={`toast${show ? " show" : ""}`} role="status" aria-live="polite">{msg}</div>;
}
