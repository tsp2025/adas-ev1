"use client";
import { useState } from "react";
import { sensors, conditions, metrics } from "@/data/sensors";

export default function CompareTable() {
  const [cid, setCid] = useState<string>("clear");
  const cond = conditions.find((c) => c.id === cid)!;
  return (
    <>
      <h2>ความน่าเชื่อถือตามสภาพแวดล้อม</h2>
      <div className="toggles" role="group" aria-label="เลือกสภาพแวดล้อม">
        {conditions.map((c) => (
          <button key={c.id} aria-pressed={cid === c.id} onClick={() => setCid(c.id)} style={{ ["--c" as string]: "#12232B" }}>{c.label}</button>
        ))}
      </div>
      <div className="bars">
        {sensors.map((s) => {
          const v = cond.score[s.slug as keyof typeof cond.score];
          return (
            <div className="bar-row" key={s.slug}>
              <span className="bar-name">{s.name}</span>
              <span className="track" role="img" aria-label={`${s.name} ${v} จาก 5`}><span style={{ width: `${v * 20}%`, background: s.color }} /></span>
              <span className="bar-val">{v}/5</span>
            </div>
          );
        })}
      </div>
      <p className="muted">คะแนนเป็นการประเมินโดยทั่วไปเพื่อการเรียนรู้ ค่าจริงขึ้นกับรุ่นและการออกแบบของแต่ละผู้ผลิต</p>
      <h2>เปรียบเทียบคุณสมบัติ</h2>
      <div className="scroll">
        <table>
          <thead><tr><th>คุณสมบัติ</th>{sensors.map((s) => <th key={s.slug} style={{ borderBottomColor: s.color }}>{s.name}</th>)}</tr></thead>
          <tbody>{metrics.map((m) => (<tr key={m.label}><th scope="row">{m.label}</th>{m.v.map((x, i) => <td key={i}>{x}</td>)}</tr>))}</tbody>
        </table>
      </div>
    </>
  );
}
