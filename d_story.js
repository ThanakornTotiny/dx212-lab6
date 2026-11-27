// User Story: "ในฐานะผู้ใช้ ฉันอยากเห็นรายการเมนูที่ราคาไม่เกินงบ เพื่อเลือกสั่งอาหารได้ตามเงินที่มี"

const menus = [
  { id: 1, name: "ข้าวกะเพราไก่ไข่ดาว", price: 55, isAvailable: true },
  { id: 2, name: "ข้าวผัดหมู", price: 50, isAvailable: true },
  { id: 3, name: "ต้มยำกุ้งน้ำข้น", price: 120, isAvailable: true },
  { id: 4, name: "สเต๊กไก่พริกไทยดำ", price: 89, isAvailable: false },
];

// คืนค่ารายการเมนูที่พร้อมขายและราคาไม่เกินงบ (เรียงจากถูกไปแพง)
const filterMenusByBudget = (menuList, maxBudget) => {
  if (!Array.isArray(menuList) || typeof maxBudget !== "number" || maxBudget <= 0) {
    return [];
  }

  return menuList
    .filter((item) => item.isAvailable && item.price <= maxBudget)
    .sort((a, b) => a.price - b.price);
};

// ทดสอบ 3 กรณี (รวมกรณีขอบ 1 กรณี)
console.log("กรณี 1 (งบ 60 บาท):", filterMenusByBudget(menus, 60));
console.log("กรณี 2 (งบ 150 บาท - ไม่แสดงเมนูที่หมด):", filterMenusByBudget(menus, 150));
console.log("กรณี 3 (Edge Case - งบ 0 หรือติดลบ):", filterMenusByBudget(menus, 0));