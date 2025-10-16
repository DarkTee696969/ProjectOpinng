import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
let remainingSeats = 80;

export async function POST(req: Request) {
  const { citizen_id, action } = await req.json();

  const student = await prisma.student.findUnique({ where: { citizen_id } });
  if (!student) return NextResponse.json({ message: "ไม่พบนักเรียน" }, { status: 404 });

  if (action === "CONFIRMED") {
    if (remainingSeats <= 0) {
      return NextResponse.json({ message: "ที่นั่งเต็มแล้ว" }, { status: 400 });
    }
    remainingSeats--;
  } else if (action === "CANCELLED") {
    remainingSeats++;
  }

  const updated = await prisma.student.update({
    where: { citizen_id },
    data: { result_status: action },
  });

  return NextResponse.json({
    message: `อัปเดตสถานะเป็น ${action}`,
    student: updated,
    remainingSeats,
  });
}
