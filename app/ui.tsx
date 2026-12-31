"use client";
import { assetPath } from "./paths";
import { useEffect, useState, useRef } from "react";
import Lenis from "lenis";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Image from "next/image";
import { email } from "./data";
export function Header() {
  const [open, set] = useState(false),
    [active, select] = useState("");
  const reduced = useReducedMotion();
  useEffect(() => {
    const watch = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) select(e.target.id);
        }),
      { rootMargin: "-25% 0px -65%" },
    );
    document.querySelectorAll("section[id]").forEach((s) => watch.observe(s));
    const lenis = reduced ? null : new Lenis({ autoRaf: true, anchors: true });
    return () => {
      watch.disconnect();
      lenis?.destroy();
    };
  }, [reduced]);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") set(false);
      }}
    >
      <div className="wrap flex items-center justify-between">
        <a
          href={assetPath("/#home")}
          className="logo"
          onClick={() => set(false)}
        >
          MMC
        </a>
        <nav className={open ? "open" : ""}>
          {["Home", "About", "Work", "Expertise", "Contact"].map((n) => (
            <a
              key={n}
              className={active === n.toLowerCase() ? "active" : ""}
              href={assetPath("/#" + n.toLowerCase())}
              onClick={() => set(false)}
            >
              {n}
            </a>
          ))}
        </nav>
        <a
          className="btn dark"
          href={assetPath("/#contact")}
          onClick={() => set(false)}
        >
          Let’s Talk <ArrowUpRight />
        </a>
        <button
          className="menu"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
export function Reveal({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={false}
      whileInView={reduced ? {} : { y: [15, 0], opacity: [0.6, 1] }}
      viewport={{ once: true }}
      transition={{ duration: 0.65 }}
    >
      {children}
    </motion.div>
  );
}
export function Preview({ src, title }: { src: string; title: string }) {
  const ref = useRef<HTMLDivElement>(null),
    reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-3%", "3%"]);
  return (
    <div className="preview" ref={ref}>
      <motion.div style={{ y: reduced ? 0 : y }}>
        <Image
          fill
          sizes="(max-width:760px) 90vw, 44vw"
          src={src}
          alt={title + " concept mockup"}
        />
      </motion.div>
    </div>
  );
}
export function ContactForm() {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const d = new FormData(e.currentTarget);
        location.href =
          "mailto:" +
          email +
          "?subject=" +
          encodeURIComponent(String(d.get("Subject"))) +
          "&body=" +
          encodeURIComponent(
            d.get("Message") + "\n\n" + d.get("Name") + "\n" + d.get("Email"),
          );
      }}
    >
      {["Name", "Email", "Subject", "Message"].map((k) => (
        <label key={k}>
          {k}
          {k === "Message" ? (
            <textarea required name={k} />
          ) : (
            <input required name={k} type={k === "Email" ? "email" : "text"} />
          )}
        </label>
      ))}
      <button className="btn dark">
        Send Message <ArrowUpRight />
      </button>
      <small>Opens your email app to review and send.</small>
    </form>
  );
}
