// คำนวณค่าโดยสารรถ NGV: 2 กม. แรก 10 บาท กม. ถัดไป กม. ละ 2 บาท (ปัดเศษขึ้น)
const calcFare = (distanceKm) => {
  // ตรวจสอบว่าเป็นตัวเลขที่ถูกต้องและไม่ติดลบ
  if (typeof distanceKm !== "number" || Number.isNaN(distanceKm) || distanceKm < 0) {
    return 0;
  }

  // ระยะทางไม่เกิน 2 กม. คิดเหมา 10 บาท
  if (distanceKm <= 2) {
    return 10;
  }

  // ปัดเศษขึ้นเฉพาะส่วนระยะทางที่เกิน 2 กม. แล้วคูณ 2 บาท
  const extraKm = Math.ceil(distanceKm - 2);
  return 10 + extraKm * 2;
};

console.log(calcFare(1.5)); // 10
console.log(calcFare(2));   // 10
console.log(calcFare(7.2)); // 22