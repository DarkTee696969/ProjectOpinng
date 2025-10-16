"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FiCreditCard, FiLock } from "react-icons/fi"; // เพิ่มไอคอน

export default function LoginPage() {
  const router = useRouter();
  const [citizenId, setCitizenId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ citizen_id: citizenId, password }),
        credentials: "include",
      });

      const data = await res.json();

      if (res.ok) {
        // หากสำเร็จ ไปยังหน้าโปรไฟล์
        router.push("/profile");
      } else {
        // หากไม่สำเร็จ แสดงข้อความผิดพลาด
        setError(data.message || "เลขบัตรประชาชนหรือรหัสผ่านไม่ถูกต้อง");
      }
    } catch (err) {
      setError("ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้ กรุณาลองใหม่อีกครั้ง");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-cyan-50 p-4">
      <div className="w-full max-w-md bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-gray-100">
        <h1 className="text-3xl font-bold mb-2 text-center text-gray-800">
          เข้าสู่ระบบ
        </h1>
        <p className="text-gray-500 mb-8 text-center">
          ยินดีต้อนรับกลับมา!
        </p>

        {error && (
          <p className="mb-4 text-center p-3 rounded-lg bg-red-100 text-red-700">
            {error}
          </p>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          {/* --- ช่องกรอกเลขบัตรประชาชน --- */}
          <div>
            <label
              htmlFor="citizenId"
              className="text-sm font-medium text-gray-600 block mb-2"
            >
              เลขบัตรประชาชน
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                <FiCreditCard className="h-5 w-5 text-gray-400" />
              </span>
              <input
                id="citizenId"
                type="text"
                placeholder="x-xxxx-xxxxx-xx-x"
                value={citizenId}
                onChange={(e) => setCitizenId(e.target.value)}
                className="w-full p-3 pl-10 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300"
                required
              />
            </div>
          </div>

          {/* --- ช่องกรอกรหัสผ่าน --- */}
          <div>
            <label
              htmlFor="password"
              className="text-sm font-medium text-gray-600 block mb-2"
            >
              รหัสผ่าน
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                <FiLock className="h-5 w-5 text-gray-400" />
              </span>
              <input
                id="password"
                type="password"
                placeholder="กรอกรหัสผ่านของคุณ"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 pl-10 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300"
                required
              />
            </div>
          </div>

          {/* --- ปุ่มล็อกอิน --- */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full p-3 rounded-lg text-white font-semibold transition-all duration-300 ease-in-out transform hover:scale-105 ${
                isSubmitting
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-indigo-600 hover:bg-indigo-700 shadow-lg hover:shadow-indigo-300"
              }`}
            >
              {isSubmitting ? "กำลังตรวจสอบ..." : "ล็อกอิน"}
            </button>
          </div>

          {/* --- ลิงก์ไปหน้าสมัครสมาชิก --- */}
          <p className="mt-6 text-sm text-center text-gray-500">
            ยังไม่มีบัญชี?{" "}
            <button
              type="button"
              onClick={() => router.push("/register")}
              className="font-medium text-indigo-600 hover:underline"
            >
              สมัครสมาชิกที่นี่
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}