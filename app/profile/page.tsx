"use client";

import { useEffect, useState } from "react";

export default function ProfilePage() {
  const [student, setStudent] = useState<any>(null);
  const [remainingSeats, setRemainingSeats] = useState<number>(80);

  useEffect(() => {
    async function fetchProfile() {
      const res = await fetch("/api/auth/me", { credentials: "include" });
      if (res.ok) {
        const data = await res.json();
        setStudent(data.student);
        setRemainingSeats(data.remainingSeats || 80);
      }
    }
    fetchProfile();
  }, []);

  const handleChangeStatus = async (
    phase: 2 | 3,
    status: "NONE" | "PENDING" | "APPROVED" | "REJECTED"
  ) => {
    if (!student) return;

    setStudent((prev: any) =>
      prev
        ? {
            ...prev,
            ...(phase === 2
              ? { phase2_status: status }
              : { phase3_status: status }),
          }
        : prev
    );

    const res = await fetch(
      phase === 2 ? "/api/phase2/status" : "/api/phase3/status",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ citizen_id: student.citizen_id, status }),
      }
    );
    const data = await res.json();
    if (!res.ok) alert(data.message || "อัปเดตสถานะไม่สำเร็จ");
  };

  const handleResult = async (action: "CONFIRMED" | "CANCELLED") => {
    if (!student) return;

    const res = await fetch("/api/auth/result", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ citizen_id: student.citizen_id, action }),
    });

    const data = await res.json();
    if (data.student) setStudent(data.student);
    if (data.remainingSeats !== undefined)
      setRemainingSeats(data.remainingSeats);
  };

  if (!student)
    return (
      <p className="text-center mt-10 text-gray-400 text-lg">Loading...</p>
    );

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 flex justify-center p-6">
      <div className="w-full max-w-4xl space-y-6">

        {/* โปรไฟล์ผู้เข้ายืนยันสอบ (เล็กลง) */}
        <div className="bg-white rounded-xl shadow-md p-4 border-l-4 border-blue-500 max-w-xl mx-auto hover:shadow-lg transition duration-300">
          <h1 className="text-2xl font-bold text-center mb-3 text-blue-700">
            ข้อมูลผู้เข้ายืนยันสอบ
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-700 text-md">
            <div>
              <span className="font-semibold">ชื่อ-นามสกุล:</span> {student.firstname} {student.middlename} {student.lastname}
            </div>
            <div>
              <span className="font-semibold">เลขบัตรประชาชน:</span> {student.citizen_id}
            </div>
            <div className="md:col-span-2">
              <span className="font-semibold">อีเมล:</span> {student.email}
            </div>
          </div>
        </div>

        {/* Phase 2 */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border-l-8 border-yellow-400 hover:shadow-2xl transition duration-300">
          <h2 className="text-2xl font-semibold mb-2 text-yellow-700">
            Phase 2: ยืนยันสิทธิ์สอบ
          </h2>
          <p className="text-gray-700 mb-3">
            สถานะปัจจุบัน:{" "}
            <span
              className={`font-bold px-2 py-1 rounded ${
                student.phase2_status === "PENDING"
                  ? "bg-yellow-200 text-yellow-800"
                  : student.phase2_status === "APPROVED"
                  ? "bg-green-200 text-green-800"
                  : "bg-red-200 text-red-800"
              }`}
            >
              {student.phase2_status}
            </span>
          </p>

          <div className="flex flex-wrap gap-2 mb-4">
            {["PENDING", "APPROVED", "REJECTED"].map((s) => (
              <button
                key={s}
                onClick={() => handleChangeStatus(2, s as any)}
                className={`px-4 py-2 rounded-lg font-medium border transition duration-200 ${
                  student.phase2_status === s
                    ? "bg-yellow-500 text-white border-yellow-600 shadow-md"
                    : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-yellow-100 hover:text-yellow-800"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Upload Phase 2 */}
          {student.phase2_status !== "APPROVED" && (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const fileInput = (e.target as HTMLFormElement).elements.namedItem("file") as HTMLInputElement;
                if (!fileInput.files?.[0]) return alert("กรุณาเลือกไฟล์");

                const formData = new FormData();
                formData.append("file", fileInput.files[0]);
                formData.append("citizen_id", student.citizen_id);

                const res = await fetch("/api/phase2/upload", {
                  method: "POST",
                  body: formData,
                });
                const data = await res.json();
                alert(data.message);
              }}
              className="flex gap-3 items-center"
            >
              <input type="file" name="file" className="border p-2 rounded flex-1" />
              <button
                type="submit"
                className="bg-yellow-500 text-white px-5 py-2 rounded hover:bg-yellow-600 transition shadow-md"
              >
                อัปโหลดเอกสาร
              </button>
            </form>
          )}
        </div>

        {/* Phase 3 */}
        {student.phase2_status === "APPROVED" && (
          <div className="bg-white rounded-2xl shadow-lg p-6 border-l-8 border-purple-400 hover:shadow-2xl transition duration-300">
            <h2 className="text-2xl font-semibold mb-2 text-purple-700">
              Phase 3: เอกสารเพิ่มเติม
            </h2>
            <p className="text-gray-700 mb-3">
              สถานะปัจจุบัน:{" "}
              <span
                className={`font-bold px-2 py-1 rounded ${
                  student.phase3_status === "PENDING"
                    ? "bg-purple-200 text-purple-800"
                    : student.phase3_status === "APPROVED"
                    ? "bg-green-200 text-green-800"
                    : student.phase3_status === "REJECTED"
                    ? "bg-red-200 text-red-800"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                {student.phase3_status}
              </span>
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
              {["NONE", "PENDING", "APPROVED", "REJECTED"].map((s) => (
                <button
                  key={s}
                  onClick={() => handleChangeStatus(3, s as any)}
                  className={`px-4 py-2 rounded-lg font-medium border transition duration-200 ${
                    student.phase3_status === s
                      ? "bg-purple-500 text-white border-purple-600 shadow-md"
                      : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-purple-100 hover:text-purple-800"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Upload Phase 3 */}
            {student.phase3_status !== "APPROVED" && (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const fileInput = (e.target as HTMLFormElement).elements.namedItem("file") as HTMLInputElement;
                  if (!fileInput.files?.[0]) return alert("กรุณาเลือกไฟล์");

                  const formData = new FormData();
                  formData.append("file", fileInput.files[0]);
                  formData.append("citizen_id", student.citizen_id);

                  const res = await fetch("/api/phase3/upload", {
                    method: "POST",
                    body: formData,
                  });
                  const data = await res.json();
                  alert(data.message);
                }}
                className="flex gap-3 items-center"
              >
                <input type="file" name="file" className="border p-2 rounded flex-1" />
                <button
                  type="submit"
                  className="bg-purple-500 text-white px-5 py-2 rounded hover:bg-purple-600 transition shadow-md"
                >
                  อัปโหลดเอกสาร
                </button>
              </form>
            )}
          </div>
        )}

        {/* ยืนยัน / สละสิทธิ์ */}
        {student.phase3_status === "APPROVED" && (
          <div className="bg-white rounded-2xl shadow-lg p-6 border-l-8 border-green-400 hover:shadow-2xl transition duration-300">
            <h2 className="text-2xl font-semibold mb-3 text-green-700">
              ยืนยัน / สละสิทธิ์
            </h2>
            <p className="text-gray-700 mb-1">
              สถานะปัจจุบัน:{" "}
              <span className="font-bold text-blue-600">{student.result_status}</span>
            </p>
            <p className="text-gray-700 mb-4">
              จำนวนที่นั่งคงเหลือ:{" "}
              <span className="font-bold text-red-600">{remainingSeats}</span>
            </p>
            <div className="flex gap-3">
              <button
                className="bg-green-500 text-white px-5 py-2 rounded hover:bg-green-600 transition shadow-md"
                onClick={() => handleResult("CONFIRMED")}
              >
                ยืนยันสิทธิ์
              </button>
              <button
                className="bg-red-500 text-white px-5 py-2 rounded hover:bg-red-600 transition shadow-md"
                onClick={() => handleResult("CANCELLED")}
              >
                สละสิทธิ์
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
