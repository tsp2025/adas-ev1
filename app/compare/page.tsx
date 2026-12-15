import CompareTable from "@/components/CompareTable";

export const metadata = { title: "เปรียบเทียบเซนเซอร์ ADAS" };

export default function Compare() {
  return (
    <div className="wrap">
      <h1>เปรียบเทียบ LiDAR, Radar, กล้อง และ OCR</h1>
      <p className="lead">ไม่มีเซนเซอร์ใดดีที่สุดในทุกสถานการณ์ รถจึงนำข้อมูลมารวมกัน (Sensor Fusion) เพื่อให้ได้ภาพที่เชื่อถือได้มากกว่าการใช้ตัวใดตัวหนึ่ง</p>
      <CompareTable />
    </div>
  );
}
