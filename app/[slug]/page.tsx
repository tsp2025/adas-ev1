import Link from "next/link";
import { notFound } from "next/navigation";
import { sensors } from "@/data/sensors";
import DeviceFigure from "@/components/DeviceFigure";

export const dynamicParams = false;
export function generateStaticParams() { return sensors.map((s) => ({ slug: s.slug })); }

export default function SensorPage({ params }: { params: { slug: string } }) {
  const i = sensors.findIndex((s) => s.slug === params.slug);
  if (i < 0) notFound();
  const s = sensors[i];
  const next = sensors[(i + 1) % sensors.length];
  return (
    <article className="wrap sensor" style={{ ["--c" as string]: s.color }}>
      <header className="shead"><div><h1>{s.name}</h1><p className="lead">{s.tagline}</p></div><DeviceFigure slug={s.slug} /></header>
      <h2>ทำงานอย่างไร</h2>
      <ol className="steps">{s.how.map((h) => <li key={h}><span>{h}</span></li>)}</ol>
      <div className="two">
        <section className="pos"><h2>จุดเด่น</h2><ul>{s.strengths.map((x) => <li key={x}>{x}</li>)}</ul></section>
        <section className="neg"><h2>ข้อจำกัด</h2><ul>{s.limits.map((x) => <li key={x}>{x}</li>)}</ul></section>
      </div>
      <h2>ข้อมูลจำเพาะ</h2>
      <dl className="specs">{s.specs.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}</dl>
      <h2>ใช้ในงานอะไร</h2>
      <ul>{s.uses.map((x) => <li key={x}>{x}</li>)}</ul>
      <p className="pager"><Link href="/compare">เปรียบเทียบทุกเซนเซอร์</Link><Link href={`/${next.slug}`}>ถัดไป: {next.name}</Link></p>
    </article>
  );
}
