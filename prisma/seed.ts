import { PrismaClient, Prisma } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("⏳ Clearing old student data...");

  // ลบข้อมูลเก่า
  await prisma.student.deleteMany({});
  console.log("✅ Old student data cleared");

  // List เลขบัตรประชาชนที่ต้องการ seed
  const citizenList = [
    "1101701234567",
    "1101701234568",
    "1101701234569",
    "1101701234570",
    "1101701234571",
    "1101701234572",
    "1101701234573",
    "1101701234574",
    "1101701234575",
  ];

  // สร้าง array ของ student record
  const studentData: Prisma.StudentCreateManyInput[] = citizenList.map(
    (citizen_id) => ({
      citizen_id,
      isRegistered: false,
      title: "",
      firstname: "",
      lastname: "",
      birthdate: new Date(), // placeholder
      province: "",
      school: "",
      email: "",
      phase2_status: "PENDING",
      phase3_status: "NONE",
      result_status: "WAITING",
    })
  );

  // เพิ่มข้อมูลทั้งหมดใน DB
  await prisma.student.createMany({
    data: studentData,
    skipDuplicates: true, // ป้องกัน citizen_id ซ้ำ
  });

  console.log("✅ Seeded student list with multiple citizen_id");
}

// รัน seed
main()
  .catch((e) => {
    console.error("❌ Error seeding data:", e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
