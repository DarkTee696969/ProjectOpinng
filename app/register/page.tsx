"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    citizen_id: "",
    laser_code: "",
    title: "นาย",
    firstname: "",
    middlename: "",
    lastname: "",
    birthdate: "",
    province: "",
    school: "",
    email: "",
    password: "",
    confirmPassword: "",
    gap_score: "",
    math_score: "",
    sci_score: "",
  });

  const [message, setMessage] = useState("");
  const [btnChecked, setBtnChecked] = useState([false, false, false, false]);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const dotLabels = [
    "กรอกข้อมูลให้ครบ",
    "ตรวจสอบความถูกต้อง",
    "ยืนยันเงื่อนไข",
    "ยอมรับนโยบาย"
  ];

  const provinces = [
    "กรุงเทพมหานคร","กระบี่","กาญจนบุรี","กาฬสินธุ์","กำแพงเพชร","ขอนแก่น","จันทบุรี",
    "ฉะเชิงเทรา","ชลบุรี","ชัยนาท","ชัยภูมิ","ชุมพร","เชียงราย","เชียงใหม่","ตรัง","ตราด",
    "ตาก","นครนายก","นครปฐม","นครพนม","นครราชสีมา","นครศรีธรรมราช","นครสวรรค์","นนทบุรี",
    "นราธิวาส","น่าน","บึงกาฬ","บุรีรัมย์","ปทุมธานี","ประจวบคีรีขันธ์","ปราจีนบุรี","ปัตตานี",
    "พระนครศรีอยุธยา","พะเยา","พังงา","พัทลุง","พิจิตร","พิษณณุโลก","เพชรบุรี","เพชรบูรณ์","แพร่",
    "ภูเก็ต","มหาสารคาม","มุกดาหาร","แม่ฮ่องสอน","ยโสธร","ยะลา","ร้อยเอ็ด","ระนอง","ระยอง",
    "ราชบุรี","ลพบุรี","ลำปาง","ลำพูน","เลย","ศรีสะเกษ","สกลนคร","สงขลา","สตูล","สมุทรปราการ",
    "สมุทรสงคราม","สมุทรสาคร","สระแก้ว","สระบุรี","สิงห์บุรี","สุโขทัย","สุพรรณบุรี","สุราษฎร์ธานี",
    "สุรินทร์","หนองคาย","หนองบัวลำภู","อ่างทอง","อำนาจเจริญ","อุดรธานี","อุตรดิตถ์","อุทัยธานี",
    "อุบลราชธานี"
  ];

  const titles = ["นาย","นาง","นางสาว"];
  const schools = ["โรงเรียน A","โรงเรียน B","โรงเรียน C"];

  useEffect(() => {
    async function fetchCitizenList() {
      const res = await fetch("/api/auth/citizens");
      const data = await res.json();
      setSuggestions(data.citizenIds);
    }
    fetchCitizenList();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleBtnToggle = (index: number) => {
    const newState = [...btnChecked];
    newState[index] = !newState[index];
    setBtnChecked(newState);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!btnChecked.every(Boolean)) {
      setMessage("ต้องกดครบ 4 จุดก่อนสมัคร");
      return;
    }

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    setMessage(data.message);

    if (res.ok) router.push("/login");
  };

  return (
    // [ตกแต่ง] เปลี่ยนพื้นหลังเป็น Gradient ที่สบายตา
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 p-4">
      {/* [ตกแต่ง] เพิ่มเงา (shadow-xl) และปรับความโค้งมน (rounded-2xl) */}
      <div className="max-w-lg w-full bg-white p-8 md:p-10 rounded-2xl shadow-xl">
        <h1 className="text-3xl font-bold mb-2 text-center text-gray-800">สมัครสอบ</h1>
        <p className="text-center text-gray-500 mb-6">กรุณากรอกข้อมูลให้ครบถ้วน</p>

        {message && <p className="mb-4 text-red-500 text-center bg-red-50 p-3 rounded-lg">{message}</p>}

        {/* [ตกแต่ง] เพิ่มระยะห่างระหว่างช่องกรอกข้อมูลเป็น space-y-4 */}
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* citizen_id autocomplete */}
          <div className="relative">
            <input
              name="citizen_id"
              placeholder="เลขบัตรประชาชน"
              value={form.citizen_id}
              onChange={handleChange}
              // [ตกแต่ง] เพิ่ม Padding, เปลี่ยนสี Focus, เพิ่ม Transition
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
            />
            {form.citizen_id && (
              // [ตกแต่ง] เพิ่มเงาและปรับปรุงสไตล์ของ Dropdown
              <ul className="absolute bg-white border w-full mt-1 max-h-36 overflow-auto z-10 rounded-lg shadow-lg">
                {suggestions
                  .filter((id: string) => id.includes(form.citizen_id))
                  .map((id: string) => (
                    <li
                      key={id}
                      onClick={() => setForm({ ...form, citizen_id: id })}
                      // [ตกแต่ง] เปลี่ยนสีตอน Hover
                      className="p-2 hover:bg-indigo-50 cursor-pointer"
                    >
                      {id}
                    </li>
                  ))}
              </ul>
            )}
          </div>

          {/* [ตกแต่ง] ปรับปรุง Input fields ทั้งหมดให้มีสไตล์เดียวกัน */}
          <select name="title" value={form.title} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition">
            {titles.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          <input name="laser_code" placeholder="เลขหลังบัตร" value={form.laser_code} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition" />
          <input name="firstname" placeholder="ชื่อ" value={form.firstname} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition" />
          <input name="middlename" placeholder="ชื่อกลาง (ถ้ามี)" value={form.middlename} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition" />
          <input name="lastname" placeholder="นามสกุล" value={form.lastname} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition" />
          <input name="birthdate" type="date" value={form.birthdate} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition" />

          <select name="province" value={form.province} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition">
            <option value="">เลือกจังหวัด</option>
            {provinces.map(p => <option key={p} value={p}>{p}</option>)}
          </select>

          <select name="school" value={form.school} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition">
            <option value="">เลือกโรงเรียน</option>
            {schools.map(s => <option key={s} value={s}>{s}</option>)}
          </select>

          <input name="email" type="email" placeholder="อีเมล" value={form.email} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition" />
          <input name="password" type="password" placeholder="รหัสผ่าน" value={form.password} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition" />
          <input name="confirmPassword" type="password" placeholder="ยืนยันรหัสผ่าน" value={form.confirmPassword} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition" />

          <input name="gap_score" type="number" placeholder="คะแนน GAP" value={form.gap_score} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition" />
          <input name="math_score" type="number" placeholder="คะแนนคณิตศาสตร์" value={form.math_score} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition" />
          <input name="sci_score" type="number" placeholder="คะแนนวิทยาศาสตร์" value={form.sci_score} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition" />

          {/* [ตกแต่ง] ปรับปรุงสไตล์ของ Checklist */}
          <div className="flex flex-col space-y-3 pt-4 pb-2">
            {dotLabels.map((label, idx) => (
              <div key={idx} className="flex items-center gap-3 cursor-pointer" onClick={() => handleBtnToggle(idx)}>
                <div
                  className={`w-5 h-5 rounded-full border-2 flex-shrink-0 transition-all duration-300 transform ${
                    btnChecked[idx] 
                      ? "bg-green-500 border-green-500 scale-110" 
                      : "bg-white border-gray-400"
                  }`}
                />
                <span className={`text-sm ${btnChecked[idx] ? "text-gray-800 font-medium" : "text-gray-600"}`}>
                  {label}
                </span>
              </div>
            ))}
          </div>

          {/* [ตกแต่ง] ปรับปรุงปุ่มสมัครให้โดดเด่นขึ้น */}
          <button
            type="submit"
            disabled={!btnChecked.every(Boolean)}
            className={`w-full p-3 rounded-lg text-white font-semibold transition-all duration-300 ease-in-out transform hover:scale-105 ${
              btnChecked.every(Boolean) 
                ? "bg-indigo-600 hover:bg-indigo-700 shadow-lg hover:shadow-indigo-300" 
                : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            ยืนยันการสมัคร
          </button>

          <p className="pt-4 text-sm text-center text-gray-500">
            มีบัญชีแล้ว?{" "}
            <button type="button" onClick={() => router.push("/login")} className="font-medium text-indigo-600 hover:underline">
              เข้าสู่ระบบ
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}