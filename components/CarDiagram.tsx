"use client";
import { useState } from "react";
import { sensors } from "@/data/sensors";

const zones: Record<string, { note: string; shapes: JSX.Element }> = {
  lidar: { note: "มองรอบตัวรถ 360 องศา ได้รูปทรง 3 มิติในระยะปานกลางถึงไกล",
    shapes: <circle cx="200" cy="215" r="150" /> },
  radar: { note: "ลำคลื่นแคบพุ่งไปด้านหน้าได้ไกลที่สุด และมีมุมเฝ้าระวังด้านหลัง",
    shapes: <><polygon points="200,150 172,12 228,12" /><circle cx="150" cy="300" r="55" /><circle cx="250" cy="300" r="55" /></> },
  camera: { note: "มุมมองด้านหน้ากว้าง เห็นเลน สี และจำแนกวัตถุได้",
    shapes: <><polygon points="200,150 80,50 320,50" /><circle cx="200" cy="320" r="45" /></> },
  ocr: { note: "ทำงานกับภาพจากกล้องหน้า โฟกัสที่ป้ายข้างทางเพื่ออ่านข้อความ",
    shapes: <polygon points="200,150 255,70 345,110" /> },
};

export default function CarDiagram() {
  const [on, setOn] = useState<string[]>(["lidar", "camera"]);
  const toggle = (s: string) => setOn((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));
  const last = on[on.length - 1];
  return (
    <div className="diagram">
      <svg viewBox="0 0 400 400" role="img" aria-label="แผนผังมองจากด้านบนแสดงพื้นที่ครอบคลุมของเซนเซอร์แต่ละชนิด">
        <rect x="0" y="0" width="400" height="400" fill="#16303B" />
        <line x1="200" y1="0" x2="200" y2="400" stroke="#2C4B58" strokeDasharray="10 14" />
        {sensors.map((s) => on.includes(s.slug) && (
          <g key={s.slug} fill={s.color} fillOpacity=".28" stroke={s.color} strokeWidth="2">{zones[s.slug].shapes}</g>
        ))}
        <rect x="172" y="150" width="56" height="130" rx="22" fill="#F2F5F6" />
        <rect x="181" y="166" width="38" height="30" rx="8" fill="#16303B" />
        {on.includes("ocr") && (<g><rect x="322" y="96" width="38" height="38" rx="19" fill="#fff" stroke="#8A3FB5" strokeWidth="4" /><text x="341" y="121" textAnchor="middle" fontSize="15" fontWeight="700" fill="#12232B">60</text></g>)}
      </svg>
      <div className="toggles" role="group" aria-label="เลือกเซนเซอร์ที่ต้องการแสดง">
        {sensors.map((s) => (
          <button key={s.slug} aria-pressed={on.includes(s.slug)} onClick={() => toggle(s.slug)} style={{ ["--c" as string]: s.color }}>
            <span className="dot" />{s.name}
          </button>
        ))}
      </div>
      <p className="note">{last ? zones[last].note : "เลือกเซนเซอร์เพื่อดูพื้นที่ที่ตรวจจับได้"}</p>
    </div>
  );
}
