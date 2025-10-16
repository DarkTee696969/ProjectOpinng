import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { hash } from "bcrypt";

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      citizen_id,
      laser_code,
      title,
      firstname,
      middlename,
      lastname,
      birthdate,
      province,
      school,
      email,
      password,
      confirmPassword,
      gap_score,
      math_score,
      sci_score,
    } = body;

    if (password !== confirmPassword) {
      return NextResponse.json({ message: "รหัสผ่านไม่ตรงกัน" }, { status: 400 });
    }

    // ตรวจสอบ citizen_id ว่ามีคนสมัครแล้ว
    const existingCitizen = await prisma.student.findUnique({ where: { citizen_id } });
    if (existingCitizen?.isRegistered) {
      return NextResponse.json({ message: "เลขบัตรประชาชนนี้สมัครแล้ว" }, { status: 400 });
    }

    // ตรวจสอบ email ซ้ำ
    const existingEmail = await prisma.student.findUnique({ where: { email } });
    if (existingEmail) {
      return NextResponse.json({ message: "อีเมลนี้มีผู้ใช้งานแล้ว" }, { status: 400 });
    }

    // Hash password
    const hashedPassword = await hash(password, 10);

    // สร้าง student ใหม่
    const student = await prisma.student.create({
      data: {
        citizen_id,
        laser_code,
        title,
        firstname,
        middlename,
        lastname,
        birthdate: new Date(birthdate),
        province,
        school,
        email,
        password: hashedPassword,
        gap_score: parseFloat(gap_score),
        math_score: parseFloat(math_score),
        sci_score: parseFloat(sci_score),
        isRegistered: true,
      },
    });

    return NextResponse.json({ message: "สมัครสำเร็จ", student });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ message: "เกิดข้อผิดพลาด" }, { status: 500 });
  }
}
