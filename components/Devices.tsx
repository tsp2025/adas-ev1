import type { JSX } from "react";

const Bg = ({ id }: { id: string }) => (
  <>
    <defs>
      <radialGradient id={`${id}-bg`} cx="50%" cy="40%" r="75%"><stop offset="0" stopColor="#F7FAFB" /><stop offset="1" stopColor="#C3CED4" /></radialGradient>
      <filter id={`${id}-blur`}><feGaussianBlur stdDeviation="6" /></filter>
    </defs>
    <rect width="400" height="300" fill={`url(#${id}-bg)`} />
  </>
);

const lidar = (
  <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ภาพจำลองเซนเซอร์ LiDAR แบบหมุน">
    <Bg id="ld" />
    <defs>
      <linearGradient id="ld-body" x1="0" x2="1"><stop offset="0" stopColor="#1B2328" /><stop offset=".25" stopColor="#4C5963" /><stop offset=".45" stopColor="#A0ADB5" /><stop offset=".7" stopColor="#3A454C" /><stop offset="1" stopColor="#11171B" /></linearGradient>
      <linearGradient id="ld-base" x1="0" x2="1"><stop offset="0" stopColor="#0E1316" /><stop offset=".4" stopColor="#323D44" /><stop offset="1" stopColor="#0B0F11" /></linearGradient>
      <linearGradient id="ld-glass" x1="0" x2="1"><stop offset="0" stopColor="#060B10" /><stop offset=".5" stopColor="#1C3342" /><stop offset="1" stopColor="#05090D" /></linearGradient>
    </defs>
    <ellipse cx="200" cy="266" rx="120" ry="16" fill="#000" opacity=".28" filter="url(#ld-blur)" />
    <rect x="108" y="206" width="184" height="52" rx="8" fill="url(#ld-base)" />
    <ellipse cx="200" cy="206" rx="92" ry="12" fill="#3B474E" />
    <circle cx="200" cy="236" r="3" fill="#3FD0D4" />
    <text x="200" y="252" textAnchor="middle" fontSize="9" fill="#9AA7AF" letterSpacing="2">LIDAR</text>
    <rect x="120" y="84" width="160" height="124" fill="url(#ld-body)" />
    <ellipse cx="200" cy="208" rx="80" ry="11" fill="#1E272D" />
    <ellipse cx="200" cy="84" rx="80" ry="13" fill="#9AA7AF" />
    <ellipse cx="200" cy="84" rx="62" ry="9" fill="#CBD4D9" />
    {[112, 154].map((y) => (
      <g key={y}>
        <rect x="134" y={y} width="132" height="34" rx="6" fill="url(#ld-glass)" stroke="#0A0F12" />
        <path d={`M142 ${y + 6} L210 ${y + 6}`} stroke="#fff" strokeOpacity=".3" strokeWidth="2" strokeLinecap="round" />
      </g>
    ))}
    {[129, 171].map((y) => (<line key={y} x1="268" y1={y} x2="400" y2={y - 14} stroke="#0F8B8D" strokeWidth="2" strokeDasharray="6 7" opacity=".65" />))}
  </svg>
);

const radar = (
  <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ภาพจำลองโมดูล Radar 77 GHz">
    <Bg id="rd" />
    <defs>
      <linearGradient id="rd-case" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#56626B" /><stop offset=".15" stopColor="#2A343B" /><stop offset="1" stopColor="#11171B" /></linearGradient>
      <linearGradient id="rd-face" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2F3C46" /><stop offset="1" stopColor="#192027" /></linearGradient>
    </defs>
    <ellipse cx="200" cy="250" rx="130" ry="14" fill="#000" opacity=".25" filter="url(#rd-blur)" />
    {[62, 302].map((x) => (<g key={x}><rect x={x} y="132" width="36" height="36" rx="6" fill="#3B474E" /><circle cx={x + 18} cy="150" r="7" fill="#8C99A1" /><circle cx={x + 18} cy="150" r="3" fill="#2A343B" /></g>))}
    <rect x="95" y="90" width="210" height="130" rx="14" fill="url(#rd-case)" />
    <rect x="108" y="103" width="184" height="94" rx="8" fill="url(#rd-face)" stroke="#0A0F12" />
    {Array.from({ length: 2 }).flatMap((_, r) => Array.from({ length: 8 }).map((__, c) => (
      <rect key={`${r}-${c}`} x={122 + c * 21} y={120 + r * 36} width="13" height="22" rx="2" fill="#50606B" opacity=".55" />
    )))}
    <path d="M115 111 L240 111" stroke="#fff" strokeOpacity=".18" strokeWidth="3" strokeLinecap="round" />
    <rect x="168" y="220" width="64" height="24" rx="4" fill="#0E1316" />
    {[0, 1, 2, 3].map((i) => (<rect key={i} x={177 + i * 13} y="228" width="7" height="10" fill="#C9A227" />))}
    {[0, 1, 2].map((i) => (<path key={i} d={`M${140 - i * 12} ${78 - i * 12} Q200 ${52 - i * 22} ${260 + i * 12} ${78 - i * 12}`} fill="none" stroke="#D9731A" strokeWidth="3" strokeLinecap="round" opacity={0.75 - i * 0.2} />))}
  </svg>
);

const camera = (
  <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ภาพจำลองกล้อง ADAS ติดกระจกหน้ารถ">
    <Bg id="cm" />
    <defs>
      <linearGradient id="cm-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5B6770" /><stop offset=".2" stopColor="#2B353C" /><stop offset="1" stopColor="#12181C" /></linearGradient>
      <radialGradient id="cm-lens" cx="40%" cy="35%" r="75%"><stop offset="0" stopColor="#5B7FD9" /><stop offset=".35" stopColor="#1E2F6B" /><stop offset="1" stopColor="#05070F" /></radialGradient>
      <radialGradient id="cm-ring" cx="50%" cy="50%" r="50%"><stop offset=".8" stopColor="#0C1013" /><stop offset=".92" stopColor="#8B98A1" /><stop offset="1" stopColor="#2A343B" /></radialGradient>
    </defs>
    <ellipse cx="200" cy="262" rx="120" ry="14" fill="#000" opacity=".25" filter="url(#cm-blur)" />
    <path d="M150 62 L250 62 L272 100 L128 100 Z" fill="#3B474E" />
    <rect x="164" y="50" width="72" height="16" rx="6" fill="#222B31" />
    <rect x="100" y="100" width="200" height="130" rx="18" fill="url(#cm-body)" />
    <path d="M112 108 L288 108" stroke="#fff" strokeOpacity=".2" strokeWidth="3" strokeLinecap="round" />
    <circle cx="200" cy="165" r="54" fill="url(#cm-ring)" />
    <circle cx="200" cy="165" r="40" fill="url(#cm-lens)" />
    <circle cx="200" cy="165" r="26" fill="none" stroke="#7FA0F0" strokeOpacity=".35" />
    <circle cx="200" cy="165" r="11" fill="#020306" />
    <ellipse cx="184" cy="148" rx="13" ry="7" fill="#fff" opacity=".5" transform="rotate(-30 184 148)" />
    {[128, 272].map((x) => (<g key={x}><circle cx={x} cy="132" r="10" fill="#0C1013" stroke="#4C5963" strokeWidth="2" /><circle cx={x - 3} cy="129" r="2.5" fill="#fff" opacity=".6" /></g>))}
    {[0, 1, 2].map((i) => (<rect key={i} x={160 + i * 28} y="222" width="16" height="4" rx="2" fill="#0A0F12" />))}
  </svg>
);

export const devices: Record<string, { svg: JSX.Element; caption: string }> = {
  lidar: { svg: lidar, caption: "LiDAR แบบหมุน ติดบนหลังคารถ หน้าต่างกระจกคือจุดส่งและรับเลเซอร์" },
  radar: { svg: radar, caption: "โมดูล Radar 77 GHz ซ่อนอยู่หลังกันชนหรือกระจังหน้า แผ่นสี่เหลี่ยมด้านในคือเสาอากาศ" },
  camera: { svg: camera, caption: "กล้อง ADAS ติดหลังกระจกหน้าตรงกระจกมองหลัง เลนส์ใหญ่ใช้ตรวจจับวัตถุและเลนถนน" },
};
