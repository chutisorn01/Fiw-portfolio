# Project Playbook: แผนการทำงานสำหรับสร้างระบบเว็บแอป & SaaS (10/10)

คู่มือสรุปขั้นตอนการทำงานจริงจากโปรเจกต์ **Smart Restaurant** สามารถนำไปใช้เป็นแม่แบบ (Template) วางแผนพัฒนาโปรเจกต์อื่นๆ ได้เลยครับ

---

## Phase 1: วางแบบแปลนก่อนเขียนโค้ด (Specification & Architecture)
1. **กำหนดขอบเขตเป็นโมดูลย่อย (Module Breakdown):**
   - แตกงานใหญ่เป็นโมดูลย่อยเรียงตามลำดับความสำคัญ (เช่น Auth → Users/Roles → Master Data → Core Workflow → Real-time → Reports → Super Admin)
2. **ออกแบบ Database Schema ตั้งแต่ต้น:**
   - วางความสัมพันธ์ของตาราง (ER / Prisma Schema) ให้รองรับ Multi-Tenant (`tenantId`) และ Multi-Branch (`branchId`) ตั้งแต่แรก จะได้ไม่ต้องรื้อแก้ฐานข้อมูลทีหลัง
3. **กำหนดโครงสร้างโค้ดให้แยกส่วนชัดเจน:**
   - **Backend (NestJS):** `Controller → Service → Repository → Mapper / DTO` พร้อม `JwtAuthGuard`, `TenantGuard`, `RolesGuard`
   - **Frontend (Feature-Sliced Design):** `app / pages / widgets / features / entities / shared`
4. **สร้างไฟล์ Spec กลาง (`AI_Development_Instruction.md`):**
   - รวมกติกา API Response Format, Error Code, UI Theme, และ Checklist ของทุกโมดูลไว้ในไฟล์เดียว

---

## Phase 2: พัฒนาทีละโมดูล + ตรวจคุณภาพทันที (Incremental Delivery)
1. **เริ่มจากฐานราก + Seeder:**
   - ทำระบบ Auth + Database Migration + **Seed Data (`seed.ts`)** ที่มีข้อมูลทดสอบครบทุกตำแหน่งตั้งแต่วันแรก
2. **ทำทีละ 1–2 โมดูล แล้วทดสอบทันที:**
   - เขียน Unit Test ควบคู่กับ Service
   - หลังจบแต่ละโมดูล ต้องรันผ่านครบทั้ง 3 คำสั่ง:
     - `npm run typecheck`
     - `npm test`
     - `npm run build`

---

## Phase 3: ทดสอบแบบผู้ใช้งานจริง & ขัดเกลา UX/UI (Real-World QA)
ลองใช้งานจริงทั้งบน **คอมพิวเตอร์** และ **มือถือ (iPhone / Android)**:
- [ ] **Mobile Responsive:** ไม่มีหน้า/ฟอร์มล้นขอบขวา (`overflow-x: clip`, `min-w-0`, `flex-col sm:flex-row`), ช่องกรอกบนมือถือใช้ `16px` (`text-base sm:text-sm`) กัน iPhone ซูมจอ
- [ ] **ภาษาครบ (i18n):** ตรวจปุ่ม, ข้อความแจ้งเตือน, และข้อความจาก Backend ให้รองรับภาษาไทย/อังกฤษครบ
- [ ] **UX ที่ทำให้ใช้งานง่าย:**
  - ปุ่ม **เปิด/ปิดตา** ในช่องรหัสผ่านทุกหน้า
  - **Confirm Dialog** ยืนยันก่อนลบข้อมูลสำคัญหรือยกเลิกรายการ
  - **Loading State** ชัดเจนบนปุ่มและแถบแจ้งเตือนระหว่างรอ API
  - **Role-based Navigation:** ซ่อนเมนูที่ไม่เกี่ยวข้องกับตำแหน่งพนักงาน
  - **Real-time & เสียงแจ้งเตือน:** ใช้ Socket.IO + Web Audio API แจ้งเตือนทันที
- [ ] **หน้า Landing / Showcase:** มีหน้าอธิบายระบบที่ `/` พร้อมปุ่มเชื่อมไป `/login`

---

## Phase 4: เตรียมขึ้น Production & ความปลอดภัย (Git & Security)
- [ ] สร้าง `.gitignore` ระดับ Root กันไฟล์ `.env`, `node_modules/`, `dist/`, `.DS_Store`
- [ ] อัปโหลดโค้ดขึ้น **Private Repository** บน GitHub
- [ ] เปลี่ยน `JWT_SECRET`, `JWT_REFRESH_SECRET`, รหัสผ่าน DB และตั้ง `CORS_ORIGIN` เป็นโดเมนจริง
- [ ] จด **Roadmap / TODO** สำหรับเฟสถัดไป (เช่น Payment Gateway, Hardware, Auto Backup) ไว้ใน `README.md`

---

## Phase 5: Deploy & บำรุงรักษา (Production Ops)
1. **เตรียมเซิร์ฟเวอร์:**
   - เช็กพอร์ตที่ว่าง (`ss -tulpn | grep LISTEN`) ไม่ให้ชนกับโปรเจกต์อื่น
   - ติดตั้ง PostgreSQL, สร้าง User/DB, รัน `npx prisma migrate deploy` และ `npx prisma db seed`
2. **รัน Backend ด้วย PM2:**
   - Build แล้วสั่ง `pm2 start dist/src/main.js --name <app-api>` + `pm2 save` + `pm2 startup`
3. **เสิร์ฟ Frontend & Reverse Proxy (Apache2):**
   - Build `frontend/dist` (ชี้ `VITE_API_URL` เป็น `https://...`)
   - ตั้ง VirtualHost (`apache2`) เสิร์ฟ Static Files + Fallback `/index.html` + Proxy `/api` และ WebSocket `/socket.io`
   - ขอ SSL ฟรีด้วย `certbot --apache` (`https://`)
4. **ตั้ง Auto Backup ฐานข้อมูลรายวัน:**
   - ใช้ `pg_dump | gzip` + `cron` รันทุกวัน และลบไฟล์เก่าอัตโนมัติ (เช่น เก็บย้อนหลัง 14 วัน)

---

## บทเรียนและข้อควรระวังสำหรับ AI (Production & Security Guardrails)
- **Media Streaming & Helmet:** ให้ `ResponseInterceptor` ข้าม `StreamableFile` เสมอ (กันไฟล์ภาพถูกห่อเป็น JSON) และตั้ง `helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } })` เพื่อให้ Frontend ดึงรูปจาก API ข้าม Origin ได้
- **Vite Build & Sub-path:** ใส่ `"browserslist": ["defaults"]` ใน Root `package.json` และหากเสิร์ฟ Admin ใต้ Sub-path (เช่น `/admin/`) ให้ตั้ง `base: '/admin/'` ใน `vite.config.ts`
- **Auth Token Safety:** เก็บ Access Token ในหน่วยความจำ (In-Memory) ร่วมกับ `HttpOnly` Refresh Cookie แทน `localStorage`
- **Apache2 Permissions:** ตั้งสิทธิ์ `chmod o+x` บน Path โฟลเดอร์และ `chmod -R o+rX` บน `dist/` ให้ `www-data` อ่านไฟล์ได้ (ป้องกัน `403 Forbidden`)
- **Git Secret Guard:** ใช้สคริปต์ตรวจเช็กก่อน Commit/Push เพื่อกันไฟล์ `.env` จริงหลุดขึ้น Repository (อนุญาตเฉพาะ `.env.example`)

