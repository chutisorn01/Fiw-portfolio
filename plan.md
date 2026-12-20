# TECHNICAL SPECIFICATION
## Personal Developer Portfolio & Project Management CMS

**Project Type:** Full-Stack Web Application  
**Design:** Apple Minimal  
**Language:** Thai + English (TH/EN)  
**Architecture:** Frontend + Backend API + Database  
**Frontend:** React + TypeScript + Feature-Sliced Design (FSD)  
**Backend:** NestJS + Prisma ORM  
**Database:** PostgreSQL  
**State Management:** TanStack React Query  
**HTTP Client:** Axios  
**Domain Strategy:** Subdomain  
**Admin:** Full Admin Dashboard  
**Document Version:** 1.0  
**Status:** Development Specification

---

# 1. PROJECT OVERVIEW

## 1.1 Project Concept

พัฒนาเว็บไซต์ Personal Developer Portfolio สำหรับนำเสนอประวัติ ความสามารถ ประสบการณ์ และผลงานด้านการพัฒนาซอฟต์แวร์ โดยมีระบบบริหารจัดการข้อมูลผ่าน Admin Dashboard ที่สามารถจัดการเนื้อหาได้ทั้งหมดโดยไม่จำเป็นต้องแก้ไข Source Code

เว็บไซต์ต้องสามารถนำเสนอผลงานต่อกลุ่มเป้าหมายได้ 2 กลุ่มหลัก

1. อาจารย์ สถาบันการศึกษา และผู้ประเมินผลงาน
2. บริษัท ผู้ประกอบการ ลูกค้า และผู้ว่าจ้างงาน Freelance

แนวคิดหลัก:

**Transforming Ideas Into Digital Solutions.**

เปลี่ยนแนวคิดให้กลายเป็นระบบดิจิทัลที่ใช้งานได้จริง

## 1.2 Project Objectives

1. สร้างพื้นที่รวบรวมผลงาน Software Development
2. นำเสนอความสามารถด้าน Frontend, Backend และ Database
3. แสดงกระบวนการคิด วิเคราะห์ปัญหา และออกแบบระบบ
4. เปิดให้ผู้เข้าชมทดลองเข้าสู่เว็บไซต์ผลงานจริง
5. จัดการผลงานผ่าน Admin Dashboard
6. รองรับภาษาไทยและภาษาอังกฤษ
7. รองรับการเพิ่มผลงานใหม่ได้โดยไม่จำกัดจำนวนในระดับแอปพลิเคชัน
8. รองรับการขยายระบบในอนาคต

## 1.3 Initial Projects

ระบบต้องมีข้อมูลผลงานเริ่มต้นดังนี้

| No. | Project | URL | Category |
|---|---|---|---|
| 01 | Smart Farm | https://smart-farm.next-th.com | Agriculture |
| 02 | KaichonPlus | https://kaichon-plus.com | SaaS |
| 03 | KaichonPlus POS | https://pos.kaichon-plus.com | POS |
| 04 | CRS Massage | https://crsmassage.com | Business Website |
| 05 | SEAI SSKRU | https://seai.sci-sskru.com | Education |

หมายเหตุ: รายละเอียดฟังก์ชัน เทคโนโลยี และบทบาทผู้พัฒนาของแต่ละโครงการต้องได้รับการยืนยันก่อนเผยแพร่ ห้ามสร้างข้อมูลที่ยังไม่มีหลักฐานรองรับ

---

# 2. SYSTEM ARCHITECTURE

## 2.1 Architecture Overview

แบ่งระบบออกเป็น 3 Applications / Layers

- Public Frontend
- Admin Frontend
- Backend API

ทั้งสอง Frontend ใช้ Backend API และ Database ชุดเดียวกัน

### System Architecture Diagram

Browser
├── Public Portfolio
│   ├── Home
│   ├── About
│   ├── Projects
│   ├── Project Details
│   ├── Skills
│   ├── Experience
│   └── Contact
│
└── Admin Dashboard
    ├── Dashboard
    ├── Projects Management
    ├── Categories Management
    ├── Technologies Management
    ├── Profile Management
    ├── Experience Management
    ├── Messages Management
    ├── Media Library
    └── Settings

ทั้งสองส่วนเชื่อมต่อ

Backend API (NestJS)
├── Authentication Module
├── Users Module
├── Profile Module
├── Projects Module
├── Categories Module
├── Technologies Module
├── Experience Module
├── Skills Module
├── Education Module
├── Media Module
├── Messages Module
└── Settings Module

Database: PostgreSQL

File Storage: Object Storage / Compatible Storage

## 2.2 Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React | UI Framework |
| TypeScript | Type Safety |
| Vite | Build Tool |
| Tailwind CSS | Styling |
| TanStack React Query | Server State |
| Axios | HTTP Client |
| React Router | Routing |
| React Hook Form | Form Management |
| Zod | Validation |
| Framer Motion | Animation |
| Lucide Icons | Icons |

### Backend

| Technology | Purpose |
|---|---|
| NestJS | Backend Framework |
| TypeScript | Programming Language |
| Prisma ORM | Database ORM |
| PostgreSQL | Relational Database |
| JWT | Authentication |
| Passport | Authentication Strategy |
| Swagger | API Documentation |
| class-validator | Request Validation |
| bcrypt / Argon2 | Password Hashing |

### Infrastructure

- Linux Server
- Nginx
- PM2
- SSL / HTTPS
- GitHub Private Repository
- Automated Database Backup
- Object Storage สำหรับรูปภาพ

---

# 3. DOMAIN STRUCTURE

กำหนดโครงสร้าง Domain แบบ Subdomain

ตัวอย่าง:

- `portfolio.example.com` — Public Website
- `admin-portfolio.example.com` — Admin Dashboard
- `api-portfolio.example.com` — Backend API

หมายเหตุ: example.com เป็นชื่อสมมติ ต้องเปลี่ยนเป็นโดเมนจริงก่อน Deploy

กำหนด CORS ให้ยอมรับเฉพาะ Origin ที่ได้รับอนุญาต

ห้ามใช้ Wildcard CORS ใน Production

---

# 4. PUBLIC FRONTEND SPECIFICATION

## 4.1 Design Concept

Apple Minimal Design

หลักการออกแบบ:

- Clean & Minimal
- White / Light Gray Background
- Black Typography
- Subtle Border
- Rounded Components
- Consistent Spacing
- Smooth Animation
- Responsive Layout
- High-Quality Project Images

Color Palette:

| Token | Value |
|---|---|
| Background | #FFFFFF |
| Secondary Background | #F5F5F7 |
| Primary Text | #1D1D1F |
| Secondary Text | #86868B |
| Border | #E5E5E7 |
| Accent | #0071E3 |

ใช้ CSS Variables หรือ Design Tokens เพื่อให้ปรับธีมได้จากส่วนกลาง

## 4.2 Public Pages

### A. Home Page `/`

องค์ประกอบ:

1. Navigation Bar
2. Hero Section
3. Introduction
4. Featured Projects
5. Skills Overview
6. Experience Overview
7. Contact CTA
8. Footer

Hero Section:

Headline:

"Transforming Ideas Into Digital Solutions."

Subtitle:

"ออกแบบและพัฒนาซอฟต์แวร์ เว็บแอปพลิเคชัน และระบบดิจิทัล เพื่อเปลี่ยนปัญหาให้กลายเป็นโซลูชันที่ใช้งานได้จริง"

Buttons:

- View My Projects
- Contact Me

### B. About Page `/about`

แสดง:

- Profile Image
- Full Name
- Professional Title
- Personal Introduction
- Career Objective
- Personal Philosophy
- Biography

ข้อมูลทั้งหมดต้องแก้ไขได้จาก Admin

### C. Projects Page `/projects`

แสดงผลงานทั้งหมดในรูปแบบ Grid

Project Card ประกอบด้วย:

- Cover Image
- Project Name
- Short Description
- Category
- Technology Tags
- Project Status
- View Details

Features:

- Search Project
- Filter by Category
- Filter by Technology
- Featured Projects
- Responsive Grid
- Pagination หรือ Load More

### D. Project Detail Page `/projects/:slug`

เป็นหน้าที่สำคัญที่สุดของระบบ

ข้อมูลประกอบด้วย:

1. Project Cover
2. Project Name
3. Project Overview
4. Problem Statement
5. Project Objectives
6. Solution
7. Key Features
8. My Responsibilities
9. Technology Stack
10. Project Gallery
11. Development Process
12. Challenges & Solutions
13. Project Status
14. Live Website
15. GitHub Repository (ถ้ามี)
16. Related Projects

ต้องรองรับเนื้อหาไทยและอังกฤษ

### E. Skills Page `/skills`

แบ่งตามหมวดหมู่ เช่น:

- Frontend Development
- Backend Development
- Database
- DevOps
- UI/UX Design
- Tools & Workflow

แสดงชื่อ Technology, Icon และระดับความสามารถเมื่อมีข้อมูลที่ยืนยันได้

### F. Experience Page `/experience`

แสดงประสบการณ์ทำงานและประสบการณ์พัฒนาโปรเจกต์

ประกอบด้วย:

- Position
- Organization
- Description
- Start Date
- End Date
- Responsibilities

### G. Contact Page `/contact`

ประกอบด้วย:

- Contact Form
- Email
- Facebook
- GitHub
- LinkedIn
- Other Social Links

Contact Form Fields:

- Name
- Email
- Subject
- Message

เมื่อส่งข้อความสำเร็จต้องบันทึกลง Database และแจ้งสถานะให้ผู้ใช้งานทราบ

---

# 5. ADMIN FRONTEND SPECIFICATION

## 5.1 Admin Layout

Admin Dashboard ต้องเป็นระบบแยกจาก Public Website

Layout:

- Sidebar Navigation
- Top Navigation
- Page Header
- Main Content
- User Profile Menu
- Notification Area

รองรับ Desktop, Tablet และ Mobile

## 5.2 Admin Modules

### A. Dashboard `/admin`

แสดงข้อมูลสรุป:

- Total Projects
- Published Projects
- Draft Projects
- Categories
- Technologies
- Total Messages
- Recent Projects
- Recent Messages

Dashboard ต้องดึงข้อมูลจริงจาก Backend ห้ามใช้ตัวเลข Mock ใน Production

### B. Projects Management

Route: `/admin/projects`

ความสามารถ:

- View Projects
- Create Project
- Edit Project
- Delete Project
- Publish / Unpublish
- Feature / Unfeature
- Reorder Projects
- Search Projects
- Filter Projects

Create / Edit Project Form:

| Field | Type |
|---|---|
| Project Name TH | Text |
| Project Name EN | Text |
| Slug | Text |
| Description TH | Textarea |
| Description EN | Textarea |
| Overview TH/EN | Rich Text |
| Problem Statement | Rich Text |
| Solution | Rich Text |
| Objectives | Rich Text |
| Responsibilities | Rich Text |
| Key Features | Repeatable Fields |
| Category | Select |
| Technologies | Multi Select |
| Cover Image | Upload |
| Gallery | Multiple Upload |
| Live URL | URL |
| GitHub URL | URL |
| Project Status | Select |
| Visibility | Select |
| Featured | Boolean |
| Sort Order | Number |

ระบบต้องตรวจสอบ Slug ไม่ให้ซ้ำกัน

### C. Categories Management

Route: `/admin/categories`

ความสามารถ:

- Create Category
- Edit Category
- Delete Category
- Category Name TH/EN
- Category Slug
- Description
- Icon
- Sort Order

ห้ามลบ Category ที่มี Project ใช้งานอยู่โดยไม่แจ้งเตือนหรือจัดการความสัมพันธ์ก่อน

### D. Technologies Management

Route: `/admin/technologies`

ข้อมูล:

- Technology Name
- Icon
- Description
- Category
- Website URL

รองรับการนำ Technology เดียวไปใช้กับหลายโปรเจกต์

### E. Profile Management

Route: `/admin/profile`

จัดการ:

- Profile Image
- Full Name TH
- Full Name EN
- Professional Title TH/EN
- Biography TH/EN
- Email
- Phone (Optional)
- Location (Optional)
- Social Links
- Resume / CV

### F. Skills Management

Route: `/admin/skills`

สามารถ:

- เพิ่มทักษะ
- แก้ไขทักษะ
- ลบทักษะ
- จัดหมวดหมู่
- กำหนดระดับความสามารถ
- จัดลำดับการแสดงผล

### G. Experience Management

Route: `/admin/experience`

จัดการข้อมูล:

- Position
- Organization
- Description TH/EN
- Start Date
- End Date
- Current Position
- Responsibilities

### H. Media Library

Route: `/admin/media`

ความสามารถ:

- Upload Image
- View Images
- Search Media
- Delete Media
- Image Preview
- Image Metadata

ข้อกำหนด:

- ตรวจสอบ MIME Type
- จำกัดขนาดไฟล์
- ป้องกันไฟล์อันตราย
- ใช้ Randomized Filename
- รองรับ WebP
- ป้องกันการลบภาพที่ยังถูกใช้งาน

### I. Messages Management

Route: `/admin/messages`

ความสามารถ:

- View Messages
- Mark as Read
- Mark as Unread
- Archive
- Delete
- Search Messages

### J. Settings

Route: `/admin/settings`

จัดการ:

- Website Title TH/EN
- Website Description TH/EN
- Default Language
- Default SEO
- Social Links
- Contact Information
- Maintenance Mode

---

# 6. FRONTEND ARCHITECTURE — FSD

กำหนดให้ Public Frontend และ Admin Frontend ใช้ Feature-Sliced Design แยกกันอย่างชัดเจน

## 6.1 Project Structure

```text
frontend/
├── public-app/
│   └── src/
│       ├── app/
│       │   ├── providers/
│       │   ├── router/
│       │   ├── styles/
│       │   └── main.tsx
│       ├── pages/
│       │   ├── home/
│       │   ├── about/
│       │   ├── projects/
│       │   ├── project-detail/
│       │   ├── skills/
│       │   ├── experience/
│       │   └── contact/
│       ├── widgets/
│       │   ├── header/
│       │   ├── footer/
│       │   ├── hero/
│       │   ├── project-grid/
│       │   └── contact-section/
│       ├── features/
│       │   ├── project-search/
│       │   ├── project-filter/
│       │   ├── language-switch/
│       │   └── contact-submit/
│       ├── entities/
│       │   ├── project/
│       │   ├── category/
│       │   ├── technology/
│       │   ├── profile/
│       │   └── experience/
│       └── shared/
│           ├── api/
│           ├── ui/
│           ├── lib/
│           ├── hooks/
│           ├── config/
│           └── types/
│
└── admin-app/
    └── src/
        ├── app/
        │   ├── providers/
        │   ├── router/
        │   └── styles/
        ├── pages/
        │   ├── login/
        │   ├── dashboard/
        │   ├── projects/
        │   ├── categories/
        │   ├── technologies/
        │   ├── profile/
        │   ├── skills/
        │   ├── experience/
        │   ├── media/
        │   ├── messages/
        │   └── settings/
        ├── widgets/
        │   ├── sidebar/
        │   ├── navbar/
        │   ├── dashboard-stats/
        │   └── data-table/
        ├── features/
        │   ├── auth-login/
        │   ├── project-create/
        │   ├── project-update/
        │   ├── project-delete/
        │   ├── project-publish/
        │   ├── media-upload/
        │   └── message-management/
        ├── entities/
        │   ├── project/
        │   ├── category/
        │   ├── technology/
        │   ├── user/
        │   └── message/
        └── shared/
            ├── api/
            ├── ui/
            ├── lib/
            ├── hooks/
            ├── config/
            └── types/
```

## 6.2 FSD Rules

ต้องปฏิบัติตาม:

1. app เป็นส่วนจัดการ Application Setup และ Providers
2. pages เป็นส่วนประกอบของแต่ละหน้า
3. widgets เป็นส่วนประกอบ UI ขนาดใหญ่ที่นำกลับมาใช้ได้
4. features เป็น Business Actions
5. entities เป็น Business Entities
6. shared เป็น Utilities และ Components กลาง

ห้าม Import จาก Layer ระดับล่างย้อนกลับไป Layer ระดับบน

ห้ามนำ Business Logic ไปใส่ใน Page Component โดยตรง

---

# 7. DATA FLOW ARCHITECTURE

กำหนด Data Flow ของทุกหน้าดังนี้

```text
Client
  ↓
Page
  ↓
Component
  ↓
Hooks
  ↓
Service
  ↓
Axios Instance
  ↓
API Endpoint
  ↓
NestJS Controller
  ↓
Service
  ↓
Prisma Repository / Data Access
  ↓
PostgreSQL
```

หมายเหตุ: Repository Layer เป็นส่วนแยกการเข้าถึงข้อมูลภายใน Backend โดย NestJS Service จะเรียก Repository หรือ Data Access Layer ก่อนติดต่อ Prisma

## 7.1 React Query

ทุก API ที่เกี่ยวข้องกับ Server State ต้องใช้ TanStack React Query

ตัวอย่าง Query Keys:

```typescript
export const projectKeys = {
  all: ["projects"] as const,
  lists: () => [...projectKeys.all, "list"] as const,
  list: (params: object) =>
    [...projectKeys.lists(), params] as const,
  details: () => [...projectKeys.all, "detail"] as const,
  detail: (slug: string) =>
    [...projectKeys.details(), slug] as const,
};
```

กำหนดให้:

- useQuery สำหรับ GET
- useMutation สำหรับ CREATE / UPDATE / DELETE
- invalidateQueries หลัง Mutation สำเร็จ
- รองรับ Loading State
- รองรับ Error State
- รองรับ Empty State
- ป้องกันการส่ง Request ซ้ำโดยไม่จำเป็น

## 7.2 Axios

สร้าง Axios Instance กลาง

```typescript
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});
```

ต้องรองรับ:

- Request Interceptor
- Response Interceptor
- Error Normalization
- Authentication Handling
- Refresh Token Handling
- Timeout Handling

ไม่อนุญาตให้เรียก Axios กระจายตาม Component โดยตรง

---

# 8. BACKEND SPECIFICATION

## 8.1 NestJS Structure

```text
backend/
└── src/
    ├── main.ts
    ├── app.module.ts
    ├── common/
    │   ├── decorators/
    │   ├── filters/
    │   ├── guards/
    │   ├── interceptors/
    │   ├── pipes/
    │   └── dto/
    ├── config/
    ├── database/
    ├── modules/
    │   ├── auth/
    │   ├── users/
    │   ├── profile/
    │   ├── projects/
    │   ├── categories/
    │   ├── technologies/
    │   ├── skills/
    │   ├── experience/
    │   ├── education/
    │   ├── media/
    │   ├── messages/
    │   └── settings/
    └── health/
```

แต่ละ Module แยก:

```text
projects/
├── projects.module.ts
├── projects.controller.ts
├── projects.service.ts
├── projects.repository.ts
├── dto/
│   ├── create-project.dto.ts
│   ├── update-project.dto.ts
│   └── query-project.dto.ts
├── mapper/
└── tests/
```

## 8.2 Authentication

ระบบ Admin ต้องมี Authentication

Features:

- Login
- Logout
- Refresh Token
- Get Current User
- Change Password
- Forgot Password (Optional)
- Session Expiration

Security:

- Hash Password ด้วย Argon2 หรือ bcrypt
- ใช้ Secure HttpOnly Cookie สำหรับ Refresh Token
- ใช้ HTTPS
- ป้องกัน CSRF ตามรูปแบบ Cookie Authentication
- Rate Limit หน้า Login
- ห้ามเก็บ Password หรือ Token ลง Local Storage
- ตรวจสอบสิทธิ์ทุก Protected Endpoint

ระบบเริ่มต้นเป็น Single Admin ได้ แต่ควรวางโครงสร้าง User และ Role ให้รองรับหลายผู้ดูแลในอนาคต

## 8.3 Authorization

กำหนด Role:

| Role | Permission |
|---|---|
| SUPER_ADMIN | Full Access |
| ADMIN | จัดการเนื้อหา |
| EDITOR | สร้างและแก้ไขเนื้อหา |

ทุกการตรวจสอบสิทธิ์ต้องทำที่ Backend ไม่ใช่แค่ซ่อนปุ่มบน Frontend

---

# 9. DATABASE DESIGN

ใช้ PostgreSQL และ Prisma ORM

## 9.1 Database Tables

### users

- id
- email
- passwordHash
- role
- isActive
- lastLoginAt
- createdAt
- updatedAt

### profiles

- id
- fullNameTh
- fullNameEn
- titleTh
- titleEn
- bioTh
- bioEn
- profileImageId
- email
- phone
- location
- createdAt
- updatedAt

### projects

- id
- nameTh
- nameEn
- slug
- shortDescriptionTh
- shortDescriptionEn
- overviewTh
- overviewEn
- problemTh
- problemEn
- solutionTh
- solutionEn
- objectivesTh
- objectivesEn
- responsibilitiesTh
- responsibilitiesEn
- coverImageId
- categoryId
- liveUrl
- githubUrl
- status
- visibility
- isFeatured
- sortOrder
- publishedAt
- createdAt
- updatedAt

### project_features

- id
- projectId
- titleTh
- titleEn
- descriptionTh
- descriptionEn
- sortOrder

### project_gallery

- id
- projectId
- mediaId
- captionTh
- captionEn
- sortOrder

### categories

- id
- nameTh
- nameEn
- slug
- descriptionTh
- descriptionEn
- icon
- sortOrder
- createdAt
- updatedAt

### technologies

- id
- name
- slug
- icon
- websiteUrl
- category
- createdAt
- updatedAt

### project_technologies

- projectId
- technologyId

เป็น Many-to-Many Relationship

### skills

- id
- name
- category
- proficiency
- sortOrder

### experiences

- id
- positionTh
- positionEn
- organization
- descriptionTh
- descriptionEn
- startDate
- endDate
- isCurrent
- sortOrder

### education

- id
- institution
- degreeTh
- degreeEn
- fieldOfStudy
- startDate
- endDate
- descriptionTh
- descriptionEn

### media

- id
- fileName
- originalName
- mimeType
- fileSize
- storageKey
- altTextTh
- altTextEn
- createdAt

### messages

- id
- name
- email
- subject
- message
- status
- ipHash
- createdAt
- updatedAt

### settings

- id
- key
- value
- updatedAt

## 9.2 Database Relationships

```text
Categories
    |
    | 1:N
    |
 Projects
    |
    | 1:N
    |
Project Features

Projects
    |
    | 1:N
    |
Project Gallery
    |
    | N:1
    |
Media

Projects
    |
    | N:M
    |
Technologies

Profiles
    |
    | 1:1
    |
Media
```

## 9.3 Database Requirements

- ใช้ UUID เป็น Primary Key
- ใช้ Foreign Key
- กำหนด Unique Constraint สำหรับ Slug
- กำหนด Index สำหรับ status, visibility, categoryId และ publishedAt
- ใช้ Transaction สำหรับข้อมูลที่เกี่ยวข้องกัน
- ใช้ Soft Delete เฉพาะข้อมูลที่จำเป็น
- ใช้ Migration สำหรับเปลี่ยนแปลง Schema
- มี Seed Data สำหรับทดสอบ

ข้อกำหนดเพิ่มเติม:

- ไม่ควรใช้ JSON Field แทนตารางความสัมพันธ์ทั้งหมด
- Project และ Technology ต้องรองรับ Many-to-Many
- การลบข้อมูลต้องคำนึงถึง Referential Integrity
- ข้อมูลที่เผยแพร่แล้วต้องไม่ถูกลบโดยไม่ตั้งใจ

---

# 10. API SPECIFICATION

Base URL:

`/api/v1`

Response Format มาตรฐาน:

```json
{
  "success": true,
  "message": "Request successful",
  "data": {},
  "meta": null
}
```

Error Format:

```json
{
  "success": false,
  "message": "Validation failed",
  "error": {
    "code": "VALIDATION_ERROR",
    "details": []
  }
}
```

## 10.1 Public API

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /profile | Profile |
| GET | /projects | Project List |
| GET | /projects/:slug | Project Detail |
| GET | /categories | Categories |
| GET | /technologies | Technologies |
| GET | /skills | Skills |
| GET | /experiences | Experience |
| GET | /education | Education |
| POST | /messages | Submit Contact |

## 10.2 Admin API

### Authentication

| Method | Endpoint |
|---|---|
| POST | /auth/login |
| POST | /auth/logout |
| POST | /auth/refresh |
| GET | /auth/me |
| PATCH | /auth/change-password |

### Projects

| Method | Endpoint |
|---|---|
| GET | /admin/projects |
| POST | /admin/projects |
| GET | /admin/projects/:id |
| PATCH | /admin/projects/:id |
| DELETE | /admin/projects/:id |
| PATCH | /admin/projects/:id/publish |
| PATCH | /admin/projects/:id/feature |
| PATCH | /admin/projects/reorder |

### Categories

| Method | Endpoint |
|---|---|
| GET | /admin/categories |
| POST | /admin/categories |
| PATCH | /admin/categories/:id |
| DELETE | /admin/categories/:id |

### Technologies

| Method | Endpoint |
|---|---|
| GET | /admin/technologies |
| POST | /admin/technologies |
| PATCH | /admin/technologies/:id |
| DELETE | /admin/technologies/:id |

### Profile

| Method | Endpoint |
|---|---|
| GET | /admin/profile |
| PATCH | /admin/profile |

### Skills / Experiences / Education

จัดทำ CRUD API สำหรับแต่ละโมดูล

### Media

| Method | Endpoint |
|---|---|
| GET | /admin/media |
| POST | /admin/media/upload |
| DELETE | /admin/media/:id |

### Messages

| Method | Endpoint |
|---|---|
| GET | /admin/messages |
| GET | /admin/messages/:id |
| PATCH | /admin/messages/:id/status |
| DELETE | /admin/messages/:id |

### Settings

| Method | Endpoint |
|---|---|
| GET | /admin/settings |
| PATCH | /admin/settings |

ทุก Admin API ต้องตรวจสอบ JWT และ Permission

---

# 11. MULTI-LANGUAGE SYSTEM

รองรับ Thai และ English ตั้งแต่เริ่มต้น

กำหนด:

- `th` = ภาษาไทย
- `en` = ภาษาอังกฤษ

Language Switcher อยู่ใน Navigation Bar

การจัดเก็บเนื้อหา:

- nameTh / nameEn
- descriptionTh / descriptionEn
- overviewTh / overviewEn

ระบบต้อง:

1. จำภาษาที่ผู้ใช้เลือก
2. รองรับการเปลี่ยนภาษาโดยไม่ต้อง Reload ทั้งเว็บไซต์
3. ใช้ URL ที่เหมาะสมกับ SEO
4. รองรับ Missing Translation
5. ไม่แสดงข้อความ `undefined` หากไม่มีคำแปล
6. ใช้ภาษาที่มีข้อมูลเป็น Default Fallback ตามกติกาที่กำหนด

ตัวอย่าง URL:

- `/th/projects/kaichon-plus`
- `/en/projects/kaichon-plus`

---

# 12. SECURITY REQUIREMENTS

## Frontend Security

- Protected Admin Routes
- Form Validation
- Sanitize Rich Text
- Secure Token Handling
- Prevent XSS
- Prevent Open Redirect
- Hide Sensitive Information

## Backend Security

- JWT Authentication
- Role-Based Authorization
- Rate Limiting
- DTO Validation
- Helmet
- CORS Allowlist
- SQL Injection Protection ผ่าน Prisma
- Password Hashing
- Secure File Upload
- Audit Logging สำหรับการเปลี่ยนแปลงสำคัญ

## Production Security

- `.env` ไม่ถูก Commit
- แยก Development / Production Environment
- เปลี่ยน JWT Secrets ก่อน Deploy
- ใช้ HTTPS
- Database ไม่เปิด Public โดยไม่จำเป็น
- สำรองข้อมูลทุกวัน
- ทดสอบการกู้คืน Backup

---

# 13. UX/UI AND RESPONSIVE REQUIREMENTS

## Desktop

- Maximum Content Width ประมาณ 1200–1280px
- Navigation เรียบง่าย
- Project Grid 3 Columns ตามพื้นที่
- Typography อ่านง่าย
- มี White Space เพียงพอ

## Tablet

- Project Grid 2 Columns
- Sidebar Admin ปรับเป็น Collapsible

## Mobile

- Project Grid 1 Column
- Navigation เป็น Mobile Menu
- Forms ไม่ล้นหน้าจอ
- Buttons มีพื้นที่กดเหมาะสม
- Input ใช้ Font Size อย่างน้อย 16px
- ป้องกัน Horizontal Overflow
- รูปภาพใช้ Responsive Aspect Ratio

## UX States

ทุกหน้าต้องมี:

- Loading State
- Empty State
- Error State
- Success Feedback
- Confirmation Dialog
- Disabled State
- Skeleton Loading ตามความเหมาะสม

Admin ต้องมี Confirm Dialog ก่อนลบข้อมูลสำคัญ

---

# 14. SEO AND PERFORMANCE

## SEO

Public Website ต้องรองรับ:

- Dynamic Page Title
- Meta Description
- Open Graph
- Twitter Card
- Canonical URL
- Sitemap.xml
- robots.txt
- Structured Data
- Semantic HTML
- Image Alt Text
- Multilingual SEO

## Performance

- Lazy Loading
- Image Optimization
- WebP / AVIF
- Code Splitting
- Route-based Chunk
- React Query Caching
- Minimize Unnecessary Re-render
- Compression
- Cache-Control

เป้าหมายการตรวจสอบ Lighthouse:

- Performance: 90+
- Accessibility: 90+
- Best Practices: 90+
- SEO: 90+

เป็นเป้าหมายสำหรับการทดสอบ ไม่ใช่การรับประกันคะแนนล่วงหน้า

---

# 15. TESTING AND QUALITY ASSURANCE

ใช้แนวทาง Incremental Delivery จาก Project Blueprint

## 15.1 Backend Testing

- Unit Test
- Service Test
- Controller Test
- Repository Test
- Authentication Test
- Authorization Test
- Validation Test

## 15.2 Frontend Testing

- Component Test
- Hook Test
- Form Validation Test
- Routing Test
- API Integration Test
- Language Switching Test

## 15.3 End-to-End Testing

ทดสอบ Workflow จริง:

1. Admin Login
2. Create Project
3. Upload Cover Image
4. Add Technology
5. Publish Project
6. ตรวจสอบ Public Website
7. Edit Project
8. Unpublish Project
9. Delete Project
10. Submit Contact Message

## 15.4 Required Commands

หลังจบแต่ละ Module ต้องผ่าน:

```bash
npm run typecheck
npm test
npm run build
```

ห้ามเริ่ม Module ถัดไปโดยปล่อยให้ Build หรือ Typecheck ของ Module ก่อนหน้ามี Error

---

# 16. DEVELOPMENT ROADMAP

แบ่งการพัฒนาเป็น Phase เพื่อควบคุมคุณภาพ

## Phase 1 — Project Foundation

- Setup Monorepo
- Setup React Applications
- Setup NestJS
- Setup PostgreSQL
- Setup Prisma
- Setup Tailwind
- Setup React Query
- Setup Axios
- Configure Environment
- Create Shared Configuration

**Deliverable:** โครงสร้างโปรเจกต์พร้อมพัฒนา

## Phase 2 — Database & Authentication

- Design Database Schema
- Prisma Migration
- Seed Admin
- Authentication
- JWT
- Refresh Token
- Role Guard
- Protected Routes

**Deliverable:** ระบบฐานรากและเข้าสู่ระบบหลังบ้านได้

## Phase 3 — Core Backend Modules

ลำดับการพัฒนา:

1. Profile
2. Projects
3. Categories
4. Technologies
5. Skills
6. Experiences
7. Education
8. Media
9. Messages
10. Settings

**Deliverable:** API สำหรับระบบ Portfolio ครบถ้วน

## Phase 4 — Public Frontend

- Home Page
- About Page
- Projects Page
- Project Details
- Skills Page
- Experience Page
- Contact Page
- Language Switcher
- SEO

**Deliverable:** เว็บไซต์ Portfolio พร้อมเชื่อมต่อข้อมูลจริง

## Phase 5 — Admin Dashboard

- Admin Layout
- Dashboard
- Project Management
- Category Management
- Technology Management
- Profile Management
- Skills Management
- Experience Management
- Media Library
- Messages Management
- Settings

**Deliverable:** ระบบจัดการ Portfolio แบบ Full Admin

## Phase 6 — Integration & Testing

- Connect All APIs
- Test All CRUD
- Test Authentication
- Test Authorization
- Test TH/EN
- Responsive Testing
- Mobile Testing
- Security Testing
- Performance Testing

**Deliverable:** ระบบพร้อมตรวจรับ

## Phase 7 — Production Deployment

- Build Applications
- Configure Nginx
- Configure Subdomains
- Configure SSL
- Deploy Backend
- Deploy Frontend
- Deploy Admin
- Configure Database
- Configure PM2
- Configure Backup
- Final Production Testing

**Deliverable:** Portfolio เปิดใช้งานจริง

---

# 17. DEPLOYMENT ARCHITECTURE

```text
Internet
   |
   v
Nginx Reverse Proxy
   |
   |--- portfolio.example.com
   |       |
   |       └── Public React App
   |
   |--- admin-portfolio.example.com
   |       |
   |       └── Admin React App
   |
   |--- api-portfolio.example.com
           |
           └── NestJS API
                   |
                   ├── Prisma ORM
                   |
                   └── PostgreSQL
```

ใช้ PM2 สำหรับจัดการ Backend Process

ใช้ Nginx สำหรับ:

- Static File Serving
- Reverse Proxy
- SSL Termination
- API Routing
- Security Headers
- Web Cache ตามความเหมาะสม

Database Backup:

- Daily Backup
- Retention 14 Days
- Gzip Compression
- ตรวจสอบ Backup
- ทดสอบ Restore

---

# 18. ACCEPTANCE CRITERIA

ระบบจะถือว่าผ่านการตรวจรับเมื่อ:

### Public Website

- [ ] เปิดหน้าเว็บไซต์ได้
- [ ] แสดงข้อมูลจาก Database จริง
- [ ] แสดงผลงานได้ไม่จำกัดจำนวนในระดับระบบ
- [ ] ค้นหาและกรองผลงานได้
- [ ] เปิดรายละเอียดผลงานได้
- [ ] เปิดเว็บไซต์ต้นฉบับได้
- [ ] สลับภาษา TH/EN ได้
- [ ] Responsive ทุกขนาดหน้าจอ
- [ ] Contact Form ใช้งานได้

### Admin Dashboard

- [ ] Login / Logout ได้
- [ ] Protected Route ทำงานได้
- [ ] เพิ่มผลงานได้
- [ ] แก้ไขผลงานได้
- [ ] ลบผลงานได้
- [ ] Publish / Unpublish ได้
- [ ] จัดการ Category ได้
- [ ] จัดการ Technology ได้
- [ ] Upload รูปภาพได้
- [ ] จัดการ Profile ได้
- [ ] จัดการ Messages ได้
- [ ] แสดงข้อมูลจาก Database จริง

### Backend

- [ ] API ทำงานได้ครบ
- [ ] Authentication ปลอดภัย
- [ ] Authorization ถูกต้อง
- [ ] Validation ทำงานได้
- [ ] Error Response เป็นมาตรฐาน
- [ ] Database Migration ทำงานได้
- [ ] Unit / Integration Tests ผ่าน

### Production

- [ ] HTTPS ใช้งานได้
- [ ] Subdomain ทำงานได้
- [ ] Nginx ทำงานถูกต้อง
- [ ] PM2 ทำงานถูกต้อง
- [ ] Backup ทำงานได้
- [ ] Restore Backup ได้

---

# 19. AI DEVELOPMENT INSTRUCTIONS

เอกสารนี้เป็นข้อกำหนดหลักสำหรับ AI Developer ทุกตัวที่เข้ามาทำงานในโปรเจกต์

## Mandatory Rules

1. อ่าน Technical Specification ก่อนเริ่มเขียนโค้ด
2. ห้ามสร้างระบบทั้งหมดในครั้งเดียว
3. ต้องแบ่งการทำงานเป็น Phase และ Module
4. ต้องตรวจสอบ Existing Code ก่อนแก้ไข
5. ห้ามสร้างไฟล์ซ้ำโดยไม่จำเป็น
6. ต้องใช้ TypeScript
7. Frontend ต้องใช้ FSD
8. ต้องใช้ React Query สำหรับ Server State
9. ต้องใช้ Axios Instance กลาง
10. ห้ามเรียก API จาก Component โดยตรง
11. ต้องแยก Page, Component, Hooks, Service และ API
12. Backend ต้องแยก Controller, Service, Repository และ DTO
13. ทุก API ต้องมี Validation
14. ทุก Admin Endpoint ต้องมี Authentication และ Authorization
15. ห้าม Hardcode ข้อมูลผลงานใน Production
16. ห้ามใช้ Mock Data แทนข้อมูลจริงโดยไม่แจ้ง
17. ต้องรองรับ TH/EN
18. ต้องตรวจ Responsive ทุก Module
19. ต้องมี Loading, Error และ Empty States
20. ต้องผ่าน Typecheck, Test และ Build ก่อนปิดงานแต่ละ Module

## Development Workflow

สำหรับทุก Module ให้ดำเนินการตามลำดับ:

1. วิเคราะห์ Requirement
2. ตรวจสอบ Dependencies
3. วางแผน File Structure
4. ออกแบบ Database หากเกี่ยวข้อง
5. ออกแบบ API Contract
6. พัฒนา Backend
7. พัฒนา Frontend
8. เชื่อมต่อ API
9. ทดสอบ Integration
10. ตรวจ Typecheck
11. ตรวจ Test
12. ตรวจ Build
13. สรุปสิ่งที่พัฒนา
14. รายงานปัญหาที่ยังเหลือ

หากพบ Requirement ที่ไม่ชัดเจน ให้รายงานและถามก่อนตัดสินใจเปลี่ยน Architecture

ห้ามเปลี่ยน Technology Stack โดยไม่ได้รับอนุญาต

---

# 20. FINAL PROJECT GOAL

เป้าหมายสูงสุดของโครงการคือสร้าง Personal Developer Portfolio ที่สามารถใช้งานได้จริงในระยะยาว โดยเป็นทั้ง:

- Personal Branding Website
- Professional Developer Portfolio
- Project Showcase
- Work Presentation Platform
- Portfolio CMS
- Admin Management System

ระบบต้องสามารถเพิ่มผลงานใหม่ได้อย่างต่อเนื่อง โดยไม่ต้องแก้ไข Source Code ของ Public Website ทุกครั้ง

**Final Vision:**

"สร้างพื้นที่ที่สะท้อนความสามารถในการเปลี่ยนปัญหาและแนวคิด ให้กลายเป็นซอฟต์แวร์ที่ใช้งานได้จริง"

**END OF TECHNICAL SPECIFICATION**