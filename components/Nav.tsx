"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { sensors } from "@/data/sensors";

const items = [
  { href: "/", label: "ภาพรวม", color: "#12232B" },
  ...sensors.map((s) => ({ href: `/${s.slug}`, label: s.name, color: s.color })),
  { href: "/compare", label: "เปรียบเทียบ", color: "#12232B" },
];

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="topbar">
      <div className="bar">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>ADAS ของรถ EV</Link>
        <button className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? "ปิดเมนู" : "เมนู"}
        </button>
        <nav id="menu" className={open ? "menu open" : "menu"} aria-label="หมวดเซนเซอร์">
          {items.map((i) => (
            <Link key={i.href} href={i.href} onClick={() => setOpen(false)}
              aria-current={path === i.href ? "page" : undefined}
              style={{ ["--c" as string]: i.color }}>
              <span className="dot" />{i.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
