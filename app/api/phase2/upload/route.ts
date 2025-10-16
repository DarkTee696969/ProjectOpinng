import { writeFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export const POST = async (req: Request) => {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;
    const citizen_id = formData.get("citizen_id") as string;

    if (!file || !citizen_id) {
      return NextResponse.json({ message: "ข้อมูลไม่ครบ" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const filePath = path.join(process.cwd(), "public", "uploads", "phase2", `${citizen_id}_phase2_${file.name}`);

    await writeFile(filePath, buffer);

    await prisma.student.update({
      where: { citizen_id },
      data: { phase2_file_path: `/uploads/${citizen_id}_phase2_${file.name}` },
    });

    return NextResponse.json({ message: "อัปโหลด Phase 2 สำเร็จ!" });
  } catch (err: any) {
    console.error("UPLOAD ERROR:", err);
    return NextResponse.json({ message: "เกิดข้อผิดพลาดขณะอัปโหลด" }, { status: 500 });
  }
};
