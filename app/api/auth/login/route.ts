import { NextResponse, NextRequest } from "next/server";
import { PrismaClient } from "@prisma/client";
import { compare } from "bcrypt";

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
  const { citizen_id, password } = await req.json();

  const student = await prisma.student.findUnique({ where: { citizen_id } });
  if (!student) return NextResponse.json({ message: "ไม่พบผู้ใช้" }, { status: 404 });

  if (!student.password) return NextResponse.json({ message: "รหัสผ่านไม่ถูกต้อง" }, { status: 400 });

  const isValid = await compare(password, student.password);
  if (!isValid) return NextResponse.json({ message: "รหัสผ่านไม่ถูกต้อง" }, { status: 400 });

  const res = NextResponse.json({ message: "Login สำเร็จ", student });
  res.cookies.set("citizen_id", student.citizen_id, {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });

  return res;
}
