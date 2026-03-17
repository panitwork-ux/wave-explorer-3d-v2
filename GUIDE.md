
# 📖 คู่มือด่วน (Quick Reference Guide)
# Wave Explorer 3D

---

## 🚀 เริ่มต้นเร็วที่สุด (5 นาที)

```bash
# 1. ติดตั้ง Node.js จาก https://nodejs.org

# 2. สร้าง package.json
echo '{
  "name": "wave-explorer-3d",
  "scripts": {
    "dev": "vite",
    "build": "vite build"
  },
  "devDependencies": {
    "vite": "^5.2.0",
    "typescript": "^5.4.0"
  }
}' > package.json

# 3. ติดตั้ง
npm install

# 4. รัน
npm run dev

# 5. เปิด http://localhost:3000 🎮
```

---

## 🎮 การควบคุม (สรุป)

| อุปกรณ์ | เดิน | กล้อง | โต้ตอบ |
|--------|------|------|-------|
| มือถือ | Joystick ⭕ | ลากนิ้วกลางจอ | ปุ่ม ✋ |
| คอมพิวเตอร์ | WASD / ลูกศร | ลากเมาส์ | E |

---

## 🌐 Deploy (สรุป)

| Platform | คำสั่ง | ฟรี? |
|---------|--------|------|
| Vercel | `npx vercel --prod` | ✅ |
| Netlify | ลากโฟลเดอร์ dist/ ไปวาง | ✅ |
| GitHub Pages | Push + GitHub Actions | ✅ |

---

## 📁 แก้ไขเนื้อหา

| ต้องการแก้ | เปิดไฟล์ |
|-----------|---------|
| คำถาม/เฉลย | `src/definitions.ts` → `QUIZ_QUESTIONS` |
| ข้อมูลคลื่น | `src/definitions.ts` → `WAVE_COMPONENTS` |
| ตำแหน่งป้าย | `src/definitions.ts` → `position: { x, y, z }` |
| ความเร็วผู้เล่น | `src/game.ts` → `playerSpeed = 5` |
| สี/ขนาดคลื่น | `src/entities.ts` → `amplitude`, `color` |
| UI/สไตล์ | `src/styles/index.css` |

---

## 🏆 ระบบคะแนน

```
80 คะแนน = เกรด A (ตอบถูกทั้ง 8 ข้อ)
60–79    = เกรด B
40–59    = เกรด C
0–39     = เกรด D

แต่ละข้อ: +10 คะแนน (ถูก) / +0 คะแนน (ผิด)
```
