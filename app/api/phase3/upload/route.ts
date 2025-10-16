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
    const filePath = path.join(process.cwd(), "public", "uploads","phase3", `${citizen_id}_phase3_${file.name}`);

    await writeFile(filePath, buffer);

    await prisma.student.update({
      where: { citizen_id },
      data: { phase3_file_path: `/uploads/${citizen_id}_phase3_${file.name}` },
    });

    return NextResponse.json({ message: "อัปโหลด Phase 3 สำเร็จ!" });
  } catch (err: any) {
    console.error("UPLOAD ERROR:", err);
    return NextResponse.json({ message: "เกิดข้อผิดพลาดขณะอัปโหลด" }, { status: 500 });
  }
};
