import Link from "next/link";
import CarDiagram from "@/components/CarDiagram";
import { sensors, pipeline } from "@/data/sensors";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <h1>รถ EV มองเห็นถนนได้อย่างไร</h1>
          <p className="lead">ระบบช่วยขับขี่อัจฉริยะ (ADAS) ใช้ LiDAR, Radar, กล้องตรวจจับวัตถุ และ OCR ทำงานร่วมกัน เพื่อรับรู้สภาพแวดล้อมรอบตัวรถแบบเรียลไทม์ เซนเซอร์แต่ละชนิดเก่งคนละด้าน จึงต้องใช้ร่วมกันเพื่อชดเชยจุดอ่อนของกันและกัน</p>
          <p className="muted">กดเลือกเซนเซอร์ในแผนผังเพื่อดูพื้นที่ที่แต่ละตัวครอบคลุม</p>
        </div>
        <CarDiagram />
      </section>
      <section className="wrap">
        <h2>เลือกเรียนทีละเซนเซอร์</h2>
        <div className="cards">
          {sensors.map((s) => (
            <Link key={s.slug} href={`/${s.slug}`} className="card" style={{ ["--c" as string]: s.color }}>
              <h3>{s.name}</h3><p>{s.tagline}</p>
            </Link>
          ))}
        </div>
        <h2>จากเซนเซอร์สู่การควบคุมรถ</h2>
        <ol className="steps">
          {pipeline.map(([t, d]) => (<li key={t}><strong>{t}</strong><span>{d}</span></li>))}
        </ol>
        <p><Link href="/compare" className="btn">เปรียบเทียบเซนเซอร์ทั้งหมด</Link></p>
      </section>
    </>
  );
}
