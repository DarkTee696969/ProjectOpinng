import { NextResponse, NextRequest } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req: NextRequest) {
  // ใช้ req.cookies.get
  const citizen_id = req.cookies.get("citizen_id")?.value;
  if (!citizen_id) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const student = await prisma.student.findUnique({ where: { citizen_id } });
  if (!student) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const confirmedCount = await prisma.student.count({ where: { result_status: "CONFIRMED" } });
  const remainingSeats = 80 - confirmedCount;

  return NextResponse.json({ student, remainingSeats });
}
