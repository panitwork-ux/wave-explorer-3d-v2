
# 🌊 Wave Explorer 3D — คู่มือติดตั้งฉบับสมบูรณ์สำหรับมือใหม่

> **สำหรับคนที่ไม่เคยใช้คอมเพื่อพัฒนาโปรแกรมมาก่อน**  
> อ่านทีละขั้นตอน ทำตามได้เลย ไม่ต้องมีความรู้พื้นฐาน

---

## 📋 สารบัญ

1. [สิ่งที่ต้องเตรียม](#-1-สิ่งที่ต้องเตรียม)
2. [ดาวน์โหลดและติดตั้งโปรแกรมที่จำเป็น](#-2-ดาวน์โหลดและติดตั้งโปรแกรมที่จำเป็น)
3. [จัดเตรียมไฟล์โปรเจค](#-3-จัดเตรียมไฟล์โปรเจค)
4. [สร้างไฟล์เพิ่มเติมที่จำเป็น](#-4-สร้างไฟล์เพิ่มเติมที่จำเป็น)
5. [ติดตั้งและรันเกมบนเครื่อง](#-5-ติดตั้งและรันเกมบนเครื่อง)
6. [อัปโหลดขึ้น GitHub](#-6-อัปโหลดขึ้น-github)
7. [นำขึ้น Vercel เพื่อให้นักเรียนเล่นได้ทั่วโลก](#-7-นำขึ้น-vercel-เพื่อให้นักเรียนเล่นได้ทั่วโลก)
8. [แชร์ลิงก์ให้นักเรียน](#-8-แชร์ลิงก์ให้นักเรียน)
9. [แก้ไขปัญหาที่พบบ่อย](#-9-แก้ไขปัญหาที่พบบ่อย)

---

## 🎒 1. สิ่งที่ต้องเตรียม

### อุปกรณ์
- คอมพิวเตอร์ Windows 10/11 หรือ macOS (ไม่รองรับ iPad/มือถือสำหรับขั้นตอนนี้)
- การเชื่อมต่ออินเทอร์เน็ต
- พื้นที่ว่างในคอมอย่างน้อย 500 MB

### บัญชีที่ต้องสมัคร (ฟรีทั้งหมด)
- **GitHub** — https://github.com (สำหรับเก็บโค้ด)
- **Vercel** — https://vercel.com (สำหรับให้คนอื่นเข้าเล่นได้)

> 💡 **GitHub คืออะไร?** คือเว็บสำหรับเก็บโค้ดโปรแกรมออนไลน์ เหมือน Google Drive แต่สำหรับโค้ดโดยเฉพาะ  
> 💡 **Vercel คืออะไร?** คือบริการที่แปลงโค้ดของเราให้กลายเป็นเว็บไซต์ที่ทุกคนเปิดได้ทันที ฟรี

---

## 💻 2. ดาวน์โหลดและติดตั้งโปรแกรมที่จำเป็น

ต้องติดตั้งโปรแกรม 3 ตัวนี้ก่อน ทำตามลำดับ

---

### 2A. ติดตั้ง Node.js

Node.js คือโปรแกรมที่ทำให้คอมพิวเตอร์เข้าใจภาษาที่ใช้เขียนเกมนี้

**ขั้นตอน:**

1. เปิดเบราว์เซอร์ไปที่ **https://nodejs.org**

2. จะเห็นปุ่มสองปุ่ม ให้คลิกปุ่มที่เขียนว่า **"LTS"** (ปุ่มซ้าย)  
   *(LTS = Long Term Support = เวอร์ชันเสถียรที่แนะนำ)*

   ![ตัวอย่าง: ปุ่มที่ควรกด คือ ด้านซ้าย เช่น "20.x.x LTS"]

3. ไฟล์ `.msi` (Windows) หรือ `.pkg` (Mac) จะดาวน์โหลดมา

4. ดับเบิลคลิกไฟล์ที่ดาวน์โหลดมา

5. กด **Next** ไปเรื่อยๆ จนถึง **Install** แล้วกด **Install**

6. รอจนติดตั้งเสร็จ แล้วกด **Finish**

**ตรวจสอบว่าติดตั้งสำเร็จ:**

- **Windows:** กด `Windows + R` พิมพ์ `cmd` กด Enter  
- **Mac:** กด `Command + Space` พิมพ์ `terminal` กด Enter

พิมพ์คำสั่งนี้แล้วกด Enter:
```
node --version
```

ถ้าเห็นตัวเลข เช่น `v20.11.0` แสดงว่าติดตั้งสำเร็จ ✅  
ถ้าเห็น "ไม่พบคำสั่ง" ให้ restart คอมแล้วลองใหม่

---

### 2B. ติดตั้ง Git

Git คือโปรแกรมสำหรับส่งไฟล์ขึ้น GitHub

**ขั้นตอน:**

1. เปิดเบราว์เซอร์ไปที่ **https://git-scm.com/downloads**

2. คลิก **"Download for Windows"** หรือ **"Download for macOS"** ตามระบบของคุณ

3. ดับเบิลคลิกไฟล์ที่ดาวน์โหลดมา

4. กด **Next** ไปเรื่อยๆ **ไม่ต้องเปลี่ยนการตั้งค่าใดๆ** จนถึงปุ่ม **Install**

5. กด **Install** รอจนเสร็จ แล้วกด **Finish**

**ตรวจสอบว่าติดตั้งสำเร็จ:**

เปิด Command Prompt หรือ Terminal ใหม่ พิมพ์:
```
git --version
```

ถ้าเห็น `git version 2.x.x` แสดงว่าสำเร็จ ✅

---

### 2C. ติดตั้ง Visual Studio Code (โปรแกรมแก้ไขไฟล์)

VS Code คือโปรแกรมสำหรับเปิดและแก้ไขไฟล์โค้ด เหมือน Microsoft Word แต่สำหรับโค้ด

**ขั้นตอน:**

1. เปิดเบราว์เซอร์ไปที่ **https://code.visualstudio.com**

2. คลิกปุ่ม **"Download for Windows"** หรือปุ่มดาวน์โหลดของระบบของคุณ

3. ติดตั้งตามปกติ (Next → Next → Install → Finish)

4. เปิดโปรแกรม VS Code ขึ้นมา จะเห็นหน้าจอสีดำ นั่นคือถูกต้องแล้ว ✅

---

## 📁 3. จัดเตรียมไฟล์โปรเจค

### 3A. สร้างโฟลเดอร์สำหรับโปรเจค

1. เปิด **File Explorer** (Windows) หรือ **Finder** (Mac)

2. ไปที่ Desktop หรือโฟลเดอร์ Documents

3. คลิกขวา → **New Folder** (Windows) หรือ **New Folder** (Mac)

4. ตั้งชื่อโฟลเดอร์ว่า **`wave-explorer-3d`**  
   *(ห้ามมีช่องว่าง ห้ามใช้ภาษาไทย)*

---

### 3B. วางไฟล์โปรเจคลงในโฟลเดอร์

ไฟล์โปรเจคที่ได้มาจะมีโครงสร้างแบบนี้:

```
wave-explorer-3d/           ← โฟลเดอร์หลักที่เราสร้าง
│
├── index.html              ← ไฟล์หน้าเว็บหลัก
├── README.md               ← ไฟล์นี้
├── GUIDE.md
│
└── src/                    ← โฟลเดอร์โค้ด
    ├── main.ts
    ├── game.ts
    ├── entities.ts
    ├── ui.ts
    ├── definitions.ts
    ├── utils.ts
    ├── libs/
    │   └── persistence.ts
    └── styles/
        └── index.css
```

**วิธีวางไฟล์:**
- นำไฟล์ทั้งหมดที่ได้รับมา วางลงในโฟลเดอร์ `wave-explorer-3d` ที่สร้างไว้
- ตรวจสอบว่า `index.html` อยู่ตรงๆ ในโฟลเดอร์ ไม่ใช่อยู่ในโฟลเดอร์ย่อยอีกชั้น

---

## 📝 4. สร้างไฟล์เพิ่มเติมที่จำเป็น

ต้องสร้างไฟล์ config เพิ่มอีก 3 ไฟล์ ทำตามขั้นตอนนี้ทีละไฟล์

### เปิดโฟลเดอร์โปรเจคใน VS Code

1. เปิด **VS Code**

2. คลิกเมนู **File** → **Open Folder...**

3. เลือกโฟลเดอร์ `wave-explorer-3d` ที่สร้างไว้

4. ถ้ามีกล่องถามว่า "Do you trust the authors?" ให้คลิก **"Yes, I trust the authors"**

5. จะเห็นไฟล์ทั้งหมดอยู่ทางซ้ายมือ ✅

---

### สร้างไฟล์ที่ 1: `package.json`

ไฟล์นี้บอกว่าโปรเจคนี้ต้องใช้โปรแกรมอะไรบ้าง

**ขั้นตอน:**

1. ใน VS Code คลิกที่ไอคอน **New File** (รูปกระดาษมีเครื่องหมาย + ที่แถบซ้าย)  
   หรือ คลิกขวาที่พื้นที่ว่างในแถบซ้าย → **New File**

2. ตั้งชื่อไฟล์ว่า **`package.json`** (สำคัญ: ต้องสะกดถูกทุกตัว)

3. กด Enter

4. ไฟล์ว่างๆ จะเปิดขึ้นทางขวา

5. **คัดลอกข้อความด้านล่างทั้งหมด** แล้ววางลงในไฟล์:

```json
{
  "name": "wave-explorer-3d",
  "version": "1.0.0",
  "description": "3D Educational Game for Thai High School Physics",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "devDependencies": {
    "vite": "^5.2.0",
    "typescript": "^5.4.0"
  }
}
```

6. กด **Ctrl + S** (Windows) หรือ **Cmd + S** (Mac) เพื่อบันทึก

---

### สร้างไฟล์ที่ 2: `tsconfig.json`

ไฟล์นี้บอกวิธีแปลงโค้ดให้เบราว์เซอร์เข้าใจ

**ขั้นตอน:**

1. สร้างไฟล์ใหม่ชื่อ **`tsconfig.json`**

2. คัดลอกข้อความด้านล่างทั้งหมดวางลงไป:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "strict": true
  },
  "include": ["src"]
}
```

3. กด **Ctrl + S** เพื่อบันทึก

---

### สร้างไฟล์ที่ 3: `vite.config.ts`

ไฟล์นี้บอกวิธีสร้างเว็บไซต์จากโค้ดของเรา

**ขั้นตอน:**

1. สร้างไฟล์ใหม่ชื่อ **`vite.config.ts`**

2. คัดลอกข้อความด้านล่างทั้งหมดวางลงไป:

```typescript
import { defineConfig } from 'vite'

export default defineConfig({
  root: '.',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
  server: {
    port: 3000,
    host: true,
    open: true
  },
  preview: {
    port: 4000,
    host: true
  }
})
```

3. กด **Ctrl + S** เพื่อบันทึก

---

### สร้างไฟล์ที่ 4: `.gitignore`

ไฟล์นี้บอก Git ว่าไฟล์ไหนไม่ต้องอัปโหลดขึ้น GitHub (เพราะมีขนาดใหญ่หรือไม่จำเป็น)

**ขั้นตอน:**

1. สร้างไฟล์ใหม่ชื่อ **`.gitignore`**  
   *(มีจุดนำหน้า ห้ามลืม)*

2. คัดลอกข้อความด้านล่างทั้งหมดวางลงไป:

```
node_modules/
dist/
.DS_Store
*.local
.env
.vite/
```

3. กด **Ctrl + S** เพื่อบันทึก

---

### ตรวจสอบโครงสร้างไฟล์

ตอนนี้โฟลเดอร์ควรมีไฟล์ครบดังนี้:

```
wave-explorer-3d/
│
├── index.html          ✅
├── package.json        ✅ (ใหม่)
├── tsconfig.json       ✅ (ใหม่)
├── vite.config.ts      ✅ (ใหม่)
├── .gitignore          ✅ (ใหม่)
├── README.md           ✅
├── GUIDE.md            ✅
│
└── src/
    ├── main.ts         ✅
    ├── game.ts         ✅
    ├── entities.ts     ✅
    ├── ui.ts           ✅
    ├── definitions.ts  ✅
    ├── utils.ts        ✅
    ├── libs/
    │   └── persistence.ts  ✅
    └── styles/
        └── index.css   ✅
```

> ⚠️ ถ้าไฟล์ไหนหายไป หรือไม่แน่ใจ ให้สร้างใหม่ตามที่ระบุข้างต้น

---

## ▶️ 5. ติดตั้งและรันเกมบนเครื่อง

### 5A. เปิด Terminal ใน VS Code

ไม่ต้องออกไปเปิด Command Prompt แยก เราสามารถใช้ Terminal ใน VS Code ได้เลย

1. ใน VS Code คลิกเมนู **Terminal** (แถบเมนูบนสุด)

2. คลิก **New Terminal**

3. จะมีกล่องสีดำปรากฏที่ด้านล่างของหน้าจอ นั่นคือ Terminal ✅

4. ตรวจสอบว่า path ที่แสดงตรงกับโฟลเดอร์ของเรา เช่น:
   - Windows: `C:\Users\ชื่อคุณ\Desktop\wave-explorer-3d>`
   - Mac: `~/Desktop/wave-explorer-3d $`
   
   ถ้าไม่ตรง ให้พิมพ์คำสั่งนี้แทน (เปลี่ยน path ตามจริง):
   ```
   cd Desktop/wave-explorer-3d
   ```

---

### 5B. ติดตั้ง Dependencies (โปรแกรมที่โปรเจคต้องใช้)

พิมพ์คำสั่งนี้ใน Terminal แล้วกด Enter:

```
npm install
```

> ⏳ **รอสักครู่** — จะมีตัวหนังสือวิ่งออกมาเยอะมาก นั่นคือปกติ  
> กระบวนการนี้อาจใช้เวลา 1–3 นาที ขึ้นอยู่กับความเร็วอินเทอร์เน็ต

เมื่อเสร็จจะเห็นข้อความประมาณว่า `added 20 packages` หรือคล้ายกัน  
และจะมีโฟลเดอร์ใหม่ชื่อ `node_modules` ปรากฏในแถบซ้าย ✅

---

### 5C. รันเกมบนเครื่อง

พิมพ์คำสั่งนี้แล้วกด Enter:

```
npm run dev
```

จะเห็นข้อความแบบนี้:

```
  VITE v5.x.x  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: http://192.168.x.x:3000/
```

**เกมรันสำเร็จแล้ว!** 🎉

เบราว์เซอร์จะเปิดขึ้นอัตโนมัติ หรือเปิดเองโดยพิมพ์ในเบราว์เซอร์:
```
http://localhost:3000
```

> 💡 **หมายเหตุ:** เกมจะรันได้เฉพาะตอนที่เปิด Terminal อยู่เท่านั้น  
> ถ้าปิด Terminal หรือ VS Code เกมก็จะหยุดทำงาน  
> ตอนนี้ยังไม่สามารถแชร์ให้คนอื่นเล่นได้ — ต้องทำขั้นตอน 6 และ 7 ก่อน

**หยุดเกม:** กด **Ctrl + C** ใน Terminal

---

## 🐙 6. อัปโหลดขึ้น GitHub

GitHub คือที่เก็บโค้ดออนไลน์ และเป็นสะพานเชื่อมไปยัง Vercel

### 6A. สมัครบัญชี GitHub

1. เปิดเบราว์เซอร์ไปที่ **https://github.com**

2. คลิก **"Sign up"** มุมขวาบน

3. กรอกข้อมูล:
   - **Username:** ชื่อผู้ใช้ภาษาอังกฤษ (ไม่มีช่องว่าง) เช่น `teacher-somchai`
   - **Email:** อีเมลของคุณ
   - **Password:** รหัสผ่านอย่างน้อย 15 ตัวอักษร หรือ 8 ตัวที่มีตัวเลข+ตัวพิมพ์ใหญ่

4. กด **"Create account"**

5. ยืนยันอีเมล (GitHub จะส่งอีเมลมาให้)

6. เข้าสู่ระบบจนเห็นหน้า Dashboard ✅

---

### 6B. สร้าง Repository ใหม่

Repository = โฟลเดอร์สำหรับเก็บโปรเจคบน GitHub

1. หลัง Login แล้ว คลิกปุ่ม **"+"** มุมขวาบน

2. คลิก **"New repository"**

3. กรอกข้อมูล:
   - **Repository name:** `wave-explorer-3d`  
     *(ต้องตรงกันเป๊ะ ไม่มีช่องว่าง ใช้ขีดกลางแทน)*
   - **Description:** `เกมการศึกษา คลื่นกล ม.ปลาย` (ใส่หรือไม่ใส่ก็ได้)
   - **Public / Private:** เลือก **Public** ✅  
     *(ต้องเป็น Public เพื่อให้ Vercel นำไปสร้างเว็บได้ฟรี)*
   - ส่วนที่เหลือ **ไม่ต้องติ๊กอะไรเพิ่ม**

4. คลิปปุ่ม **"Create repository"** สีเขียว

5. จะเห็นหน้าว่างๆ พร้อมคำแนะนำ — ยังไม่ต้องทำอะไรที่นี่ ✅

---

### 6C. ตั้งค่า Git บนเครื่อง (ทำครั้งเดียวตลอดชีพ)

กลับมาที่ **Terminal ใน VS Code** แล้วพิมพ์คำสั่งด้านล่างทีละบรรทัด  
*(เปลี่ยน "ชื่อของคุณ" และ "อีเมลของคุณ" เป็นข้อมูลจริงของคุณ)*

```
git config --global user.name "ชื่อของคุณ"
```
กด Enter แล้วพิมพ์:
```
git config --global user.email "อีเมลที่ใช้สมัคร GitHub"
```
กด Enter

ตัวอย่าง:
```
git config --global user.name "Somchai Jaidee"
git config --global user.email "somchai@gmail.com"
```

> ℹ️ คำสั่งเหล่านี้แค่บอก Git ว่าเราคือใคร ไม่มีข้อความตอบกลับ = สำเร็จ ✅

---

### 6D. อัปโหลดโค้ดขึ้น GitHub

ใน Terminal พิมพ์คำสั่งตามลำดับนี้ ทีละบรรทัด กด Enter ทุกครั้ง:

**คำสั่งที่ 1:** เริ่มต้นระบบ Git ในโฟลเดอร์ของเรา
```
git init
```

**คำสั่งที่ 2:** เพิ่มไฟล์ทั้งหมดเข้าระบบ
```
git add .
```
*(มีจุดหลัง add ด้วย)*

**คำสั่งที่ 3:** บันทึกเป็น Checkpoint แรก
```
git commit -m "เพิ่มไฟล์โปรเจคครั้งแรก"
```

**คำสั่งที่ 4:** ตั้งชื่อ branch หลักว่า main
```
git branch -M main
```

**คำสั่งที่ 5:** เชื่อมต่อกับ GitHub  
*(เปลี่ยน `YOUR_USERNAME` เป็น username GitHub ของคุณ)*
```
git remote add origin https://github.com/YOUR_USERNAME/wave-explorer-3d.git
```

ตัวอย่าง:
```
git remote add origin https://github.com/teacher-somchai/wave-explorer-3d.git
```

**คำสั่งที่ 6:** อัปโหลดขึ้น GitHub
```
git push -u origin main
```

---

### 6E. เข้าสู่ระบบ GitHub ผ่าน Terminal

เมื่อพิมพ์คำสั่ง push ครั้งแรก จะมีกล่อง Login ปรากฏขึ้น:

**บน Windows:**
- จะเปิดหน้าต่าง browser หรือกล่อง popup ให้ Login
- คลิก **"Sign in with your browser"**
- Login บนเบราว์เซอร์ แล้วคลิก **"Authorize git-ecosystem"**
- กลับมาที่ Terminal จะเห็น upload กำลังทำงาน

**บน Mac:**
- อาจมีกล่อง popup ถามชื่อผู้ใช้และรหัสผ่าน
- ใส่ **Username** และ **รหัสผ่าน** GitHub

> ⚠️ **ถ้า Login ด้วย Password ไม่ได้:** GitHub เปลี่ยนมาใช้ Token แทน  
> ดูวิธีสร้าง Token ในส่วน [แก้ไขปัญหา #1](#-9-แก้ไขปัญหาที่พบบ่อย)

---

### 6F. ตรวจสอบว่าอัปโหลดสำเร็จ

1. ไปที่ **https://github.com/YOUR_USERNAME/wave-explorer-3d**

2. ควรเห็นไฟล์ทั้งหมดอยู่บน GitHub แล้ว ✅

หน้าตาจะคล้ายกับนี้:
```
wave-explorer-3d
├── src/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

### 6G. สร้าง GitHub Actions (ระบบ Build อัตโนมัติ) — ไม่บังคับถ้าใช้ Vercel

*หากใช้ Vercel (ขั้นตอนที่ 7) ก็ไม่จำเป็นต้องทำส่วนนี้ Vercel จัดการให้เองทั้งหมด*

ถ้าต้องการใช้ GitHub Pages แทน Vercel ทำดังนี้:

1. ใน VS Code สร้างโฟลเดอร์ใหม่ตามลำดับนี้:
   - สร้างโฟลเดอร์ **`.github`** (มีจุดนำหน้า)
   - ภายในสร้างโฟลเดอร์ **`workflows`**

2. ภายในโฟลเดอร์ `workflows` สร้างไฟล์ใหม่ชื่อ **`deploy.yml`**

3. คัดลอกข้อความต่อไปนี้วางลงในไฟล์:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: npm install
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: './dist'

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/deploy-pages@v4
        id: deployment
```

4. บันทึกไฟล์ (Ctrl + S)

5. อัปโหลดขึ้น GitHub:
```
git add .
git commit -m "เพิ่ม GitHub Actions"
git push
```

6. ไปที่ GitHub Repository → **Settings** → **Pages** → เปลี่ยน Source เป็น **"GitHub Actions"**

7. รอ 3–5 นาที จะได้ URL เช่น `https://YOUR_USERNAME.github.io/wave-explorer-3d/`

---

## 🚀 7. นำขึ้น Vercel เพื่อให้นักเรียนเล่นได้ทั่วโลก

Vercel แนะนำมากกว่า GitHub Pages เพราะเร็วกว่า และตั้งค่าง่ายกว่า

### 7A. สมัครบัญชี Vercel

1. เปิดเบราว์เซอร์ไปที่ **https://vercel.com**

2. คลิก **"Sign Up"** มุมขวาบน

3. เลือก **"Continue with GitHub"**  
   *(ใช้บัญชี GitHub ที่สมัครไว้แล้ว ไม่ต้องสมัครใหม่)*

4. คลิก **"Authorize Vercel"** เพื่ออนุญาต

5. Vercel จะถามว่าเป็น personal หรือ team → เลือก **"Continue for personal use"** หรือ **"Hobby"**

6. เข้าสู่ Dashboard ของ Vercel แล้ว ✅

---

### 7B. Import โปรเจคจาก GitHub

1. ใน Vercel Dashboard คลิกปุ่ม **"Add New..."**

2. คลิก **"Project"**

3. จะเห็นรายการ GitHub Repository ของคุณ

4. ค้นหา **`wave-explorer-3d`** แล้วคลิก **"Import"**

   > ถ้าหาไม่เจอ: คลิก **"Adjust GitHub App Permissions"** → เลือก repository → บันทึก

---

### 7C. ตั้งค่า Build Settings

หน้า "Configure Project" ให้ตั้งค่าดังนี้:

| การตั้งค่า | ค่าที่ต้องใส่ |
|-----------|-------------|
| **Framework Preset** | เลือก **Vite** จากรายการ |
| **Root Directory** | ปล่อยว่าง หรือ `./` |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |
| **Install Command** | `npm install` |

> ℹ️ ส่วนใหญ่ Vercel จะตรวจจับค่าเหล่านี้ให้อัตโนมัติ  
> ถ้าตรวจจับได้แล้ว ไม่ต้องเปลี่ยนอะไร

คลิก **"Deploy"** สีดำ/ขาว

---

### 7D. รอ Build เสร็จ

- จะเห็นหน้าจอแสดงความคืบหน้า มีตัวหนังสือวิ่ง
- รอประมาณ **1–3 นาที**
- เมื่อเสร็จจะเห็น **"Congratulations!"** และภาพ Preview ของเกม 🎉

---

### 7E. รับ URL ของเกม

หลัง Deploy สำเร็จ Vercel จะให้ URL เช่น:

```
https://wave-explorer-3d.vercel.app
```

หรืออาจมีตัวเลขสุ่มต่อท้าย เช่น:
```
https://wave-explorer-3d-abc123.vercel.app
```

**คัดลอก URL นี้ไว้เพื่อแชร์ให้นักเรียน** ✅

---

### 7F. ปรับปรุง URL ให้สวยงาม (ไม่บังคับ)

1. ใน Vercel Dashboard คลิกที่โปรเจค `wave-explorer-3d`

2. คลิก **"Settings"**

3. คลิก **"Domains"**

4. เปลี่ยนชื่อได้เป็น เช่น `wave-physics-class.vercel.app`

5. คลิก **"Save"**

---

### 7G. Auto-Deploy (อัปเดตเกมอัตโนมัติ)

เมื่อตั้งค่าเรียบร้อยแล้ว ทุกครั้งที่คุณแก้ไขโค้ดและ push ขึ้น GitHub  
Vercel จะ **Build และ Deploy ใหม่อัตโนมัติทันที** ภายใน 2–3 นาที  
ไม่ต้องทำอะไรเพิ่มอีกเลย ✅

**วิธีอัปเดตโค้ดในอนาคต:**
```
git add .
git commit -m "อธิบายการเปลี่ยนแปลง"
git push
```
แค่นี้พอ Vercel จะจัดการเอง

---

## 📲 8. แชร์ลิงก์ให้นักเรียน

ตอนนี้เกมอยู่บนอินเทอร์เน็ตแล้ว แชร์ได้หลายวิธี:

### วิธีที่ 1: คัดลอกลิงก์

```
https://wave-explorer-3d.vercel.app
```

แปะใน Line กลุ่มห้อง, Google Classroom, หรือ Microsoft Teams ได้เลย

---

### วิธีที่ 2: สร้าง QR Code (แนะนำ)

สะดวกมากสำหรับฉายบนโปรเจคเตอร์ในห้องเรียน

1. ไปที่ **https://qr-code-generator.com**

2. เลือก **"URL"**

3. วาง URL ของเกม

4. คลิก **"Generate QR Code"**

5. ดาวน์โหลดเป็น PNG หรือ SVG

6. แทรกลงใน PowerPoint หรือฉายบนโปรเจคเตอร์

---

### วิธีที่ 3: Google Classroom

1. สร้าง Assignment ใหม่

2. คลิก **"Add"** → **"Link"**

3. วาง URL ของเกม

4. เพิ่มคำสั่ง:
   ```
   เล่นเกมแล้วแคปหน้าจอผลสรุปคะแนนส่ง
   (ต้องเห็นชื่อ-นามสกุล ชั้น เลขที่ และคะแนน)
   ```

---

### คำแนะนำสำหรับนักเรียน

บอกนักเรียนว่า:

```
📱 วิธีเล่น Wave Explorer 3D:
1. เปิดลิงก์ (หรือสแกน QR Code)
2. หมุนมือถือเป็นแนวนอน
3. กรอกชื่อ-นามสกุล ชั้น เลขที่ ให้ครบ
4. เดินสำรวจโลก 3D หาป้ายคำถาม
5. กดปุ่ม ✋ เพื่อตอบคำถาม (ทั้งหมด 8 ข้อ)
6. แคปหน้าสรุปคะแนนส่งครู

📸 วิธีแคปหน้าจอ:
- iPhone: กดปุ่มด้านข้าง + Volume Up พร้อมกัน
- Android: กดปุ่ม Power + Volume Down พร้อมกัน
```

---

## 🔧 9. แก้ไขปัญหาที่พบบ่อย

---

### ❌ ปัญหาที่ 1: `git push` แล้วขึ้น Error เรื่อง Password

**สาเหตุ:** GitHub ไม่รองรับ Password ธรรมดาอีกแล้ว ต้องใช้ Personal Access Token

**วิธีสร้าง Token:**

1. ไปที่ GitHub → คลิกรูปโปรไฟล์มุมขวาบน → **"Settings"**

2. เลื่อนลงมาล่างสุด คลิก **"Developer settings"**

3. คลิก **"Personal access tokens"** → **"Tokens (classic)"**

4. คลิก **"Generate new token"** → **"Generate new token (classic)"**

5. ตั้งค่า:
   - **Note:** `my-token` (ตั้งชื่ออะไรก็ได้)
   - **Expiration:** เลือก `No expiration` หรือ `90 days`
   - **Select scopes:** ติ๊ก ✅ **`repo`** (กล่องบนสุด)

6. เลื่อนลงล่าง คลิก **"Generate token"**

7. จะเห็นรหัสยาวๆ เช่น `ghp_xxxxxxxxxxxxxxxxxxxx`  
   **คัดลอกทันที! จะดูได้แค่ครั้งเดียว**

8. กลับมาที่ Terminal พิมพ์ push ใหม่:
   ```
   git push -u origin main
   ```
   เมื่อถามรหัสผ่าน ให้วาง Token แทน Password

---

### ❌ ปัญหาที่ 2: `npm install` ล้มเหลว ขึ้น Error

**วิธีแก้:**

```
npm cache clean --force
```
กด Enter แล้วลอง `npm install` ใหม่อีกครั้ง

ถ้ายังไม่ได้:
```
npm install --legacy-peer-deps
```

---

### ❌ ปัญหาที่ 3: Vercel Build ล้มเหลว ขึ้น Error สีแดง

**วิธีตรวจสอบ:**

1. คลิกที่ Deploy ที่ล้มเหลวใน Vercel

2. คลิก **"View Build Logs"**

3. หา Error สีแดง แล้วอ่านข้อความ

**Error ที่พบบ่อย:**

| ข้อความ Error | วิธีแก้ |
|--------------|---------|
| `Cannot find package.json` | ตรวจสอบว่า package.json อยู่ใน root ของ repository |
| `Build failed: TypeScript error` | รัน `npm run build` บนเครื่องก่อน ดู Error แล้วแก้ |
| `ENOENT: no such file` | มีไฟล์หายไป ตรวจสอบโครงสร้างโฟลเดอร์ |

---

### ❌ ปัญหาที่ 4: เปิดหน้าเว็บแล้วหน้าจอดำ ไม่มีอะไรขึ้น

**วิธีแก้:**

1. กด **F12** เปิด Developer Tools

2. คลิกแท็บ **"Console"**

3. ดูข้อความ Error สีแดง

4. ถ้าเห็น `WebGL not supported` → เปลี่ยนมาใช้ Chrome รุ่นล่าสุด

5. ถ้าเห็น `Failed to load module` → รีเฟรชหน้าใหม่ (Ctrl + F5)

---

### ❌ ปัญหาที่ 5: ไม่เห็น Repository ใน Vercel

**วิธีแก้:**

1. ใน Vercel ตอน Import Project คลิก **"Adjust GitHub App Permissions"**

2. เลือก **"All repositories"** หรือเลือกเฉพาะ `wave-explorer-3d`

3. คลิก **"Save"**

4. กลับมา Import ใหม่

---

### ❌ ปัญหาที่ 6: npm run dev แล้วเปิดเบราว์เซอร์เองไม่ได้

**วิธีแก้:** เปิดเบราว์เซอร์เอง แล้วพิมพ์ที่ address bar:
```
http://localhost:3000
```

---

### ❌ ปัญหาที่ 7: ไฟล์ `.gitignore` ไม่ปรากฏใน VS Code

บางระบบซ่อนไฟล์ที่ขึ้นต้นด้วยจุด (.)

**วิธีแก้บน Windows:**
1. เปิด File Explorer
2. คลิก **View** → **Show** → ติ๊ก **"Hidden items"**

**บน Mac:**
1. ใน Finder กด **Cmd + Shift + .** เพื่อแสดงไฟล์ซ่อน

---

## ✅ สรุปขั้นตอนทั้งหมด (Checklist)

ใช้รายการนี้ตรวจสอบว่าทำครบทุกขั้นตอน:

```
การติดตั้งโปรแกรม:
☐ ติดตั้ง Node.js (ตรวจสอบด้วย node --version)
☐ ติดตั้ง Git (ตรวจสอบด้วย git --version)
☐ ติดตั้ง VS Code

การเตรียมไฟล์:
☐ สร้างโฟลเดอร์ wave-explorer-3d
☐ วางไฟล์โปรเจคทั้งหมดลงในโฟลเดอร์
☐ สร้างไฟล์ package.json
☐ สร้างไฟล์ tsconfig.json
☐ สร้างไฟล์ vite.config.ts
☐ สร้างไฟล์ .gitignore

การทดสอบบนเครื่อง:
☐ รัน npm install สำเร็จ
☐ รัน npm run dev สำเร็จ
☐ เปิดเกมได้ที่ http://localhost:3000

การอัปโหลด GitHub:
☐ สมัครบัญชี GitHub
☐ สร้าง Repository ชื่อ wave-explorer-3d (Public)
☐ ตั้งค่า git config user.name และ user.email
☐ รัน git init, git add ., git commit, git remote add, git push
☐ ตรวจสอบไฟล์ขึ้น GitHub แล้ว

การ Deploy บน Vercel:
☐ สมัครบัญชี Vercel ด้วย GitHub
☐ Import โปรเจค wave-explorer-3d
☐ ตั้งค่า Framework เป็น Vite
☐ Deploy สำเร็จ ได้ URL
☐ ทดสอบ URL บนมือถือ

การแชร์:
☐ คัดลอก URL ไปแชร์ใน Line หรือ Google Classroom
☐ (ถ้าต้องการ) สร้าง QR Code
```

---

## 📞 ขอความช่วยเหลือ

ถ้าติดปัญหาในขั้นตอนไหน:

1. **แคปหน้าจอ** ข้อความ Error ที่เห็น

2. **จดจำ** ว่าติดอยู่ที่ขั้นตอนไหน (เช่น "ติดที่ npm install")

3. **นำข้อมูลเหล่านี้** ไปถามผู้ช่วย หรือ Search Google ด้วยข้อความ Error

> 💡 **เทคนิค Google:** คัดลอกข้อความ Error (ภาษาอังกฤษ) แล้ว Search จะได้คำตอบเร็วกว่า

---

*🌊 Wave Explorer 3D — สร้างเพื่อการศึกษาฟิสิกส์ไทย*
