import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  const { citizen_id, status } = await req.json();

  const student = await prisma.student.update({
    where: { citizen_id },
    data: { phase2_status: status },
  });

  return NextResponse.json({ message: "อัปเดตสถานะสำเร็จ", student });
}
