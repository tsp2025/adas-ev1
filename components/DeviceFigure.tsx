"use client";
import { useEffect, useRef, useState } from "react";
import { devices } from "./Devices";

export default function DeviceFigure({ slug }: { slug: string }) {
  const d = devices[slug];
  const [open, setOpen] = useState(false);
  const [z, setZ] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number } | null>(null);
  const opener = useRef<HTMLButtonElement>(null);

  const close = () => { setOpen(false); setZ(1); setPos({ x: 0, y: 0 }); opener.current?.focus(); };
  const zoom = (v: number) => { const n = Math.min(4, Math.max(1, +(z + v).toFixed(2))); setZ(n); if (n === 1) setPos({ x: 0, y: 0 }); };

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "+" || e.key === "=") zoom(0.5);
      if (e.key === "-") zoom(-0.5);
    };
    window.addEventListener("keydown", key);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", key); };
  });

  if (!d) return null;
  return (
    <figure className="figure">
      <button ref={opener} className="figbtn" onClick={() => setOpen(true)} aria-label="ขยายภาพ">
        {d.svg}<span className="hint">แตะเพื่อขยายภาพ</span>
      </button>
      <figcaption>{d.caption} (ภาพประกอบจำลอง)</figcaption>
      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="ภาพขยาย" onClick={close}>
          <div className="lbtools" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => zoom(-0.5)} aria-label="ซูมออก">−</button>
            <span>{Math.round(z * 100)}%</span>
            <button onClick={() => zoom(0.5)} aria-label="ซูมเข้า">+</button>
            <button onClick={() => { setZ(1); setPos({ x: 0, y: 0 }); }}>รีเซ็ต</button>
            <button onClick={close}>ปิด</button>
          </div>
          <div className="lbstage" onClick={(e) => e.stopPropagation()}
            onWheel={(e) => zoom(e.deltaY < 0 ? 0.25 : -0.25)}
            onPointerDown={(e) => { if (z > 1) { drag.current = { x: e.clientX - pos.x, y: e.clientY - pos.y }; e.currentTarget.setPointerCapture(e.pointerId); } }}
            onPointerMove={(e) => { if (drag.current) setPos({ x: e.clientX - drag.current.x, y: e.clientY - drag.current.y }); }}
            onPointerUp={() => { drag.current = null; }}
            style={{ cursor: z > 1 ? "grab" : "default" }}>
            <div style={{ transform: `translate(${pos.x}px,${pos.y}px) scale(${z})`, transformOrigin: "center", transition: drag.current ? "none" : "transform .15s" }}>{d.svg}</div>
          </div>
          <p className="lbhint">ใช้ปุ่ม + − หรือเลื่อนลูกกลิ้งเมาส์เพื่อซูม ลากเพื่อเลื่อนภาพ กด Esc เพื่อปิด</p>
        </div>
      )}
    </figure>
  );
}
