import { PrismaClient, ProjectStatus, ProjectVisibility, UserRole } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  const adminEmail = process.env.SEED_ADMIN_EMAIL ?? 'admin@portfolio.local';
  const adminPassword = process.env.SEED_ADMIN_PASSWORD ?? 'Admin@123456';
  const passwordHash = await bcrypt.hash(adminPassword, 12);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      passwordHash,
      role: UserRole.SUPER_ADMIN,
      isActive: true,
    },
  });

  const existingProfile = await prisma.profile.findFirst();
  if (!existingProfile) {
    await prisma.profile.create({
      data: {
        fullNameTh: 'ผู้พัฒนาซอฟต์แวร์ (แก้ไขได้ใน Admin)',
        fullNameEn: 'Software Developer (Editable in Admin)',
        titleTh: 'Full-Stack Developer',
        titleEn: 'Full-Stack Developer',
        bioTh:
          'ออกแบบและพัฒนาซอฟต์แวร์ เว็บแอปพลิเคชัน และระบบดิจิทัล เพื่อเปลี่ยนปัญหาให้กลายเป็นโซลูชันที่ใช้งานได้จริง',
        bioEn:
          'Designing and building software, web applications, and digital systems to transform ideas into practical solutions.',
        email: 'contact@portfolio.local',
      },
    });
  }

  const categoriesData = [
    {
      nameTh: 'เกษตรอัจฉริยะ',
      nameEn: 'Agriculture',
      slug: 'agriculture',
      sortOrder: 1,
    },
    {
      nameTh: 'ซอฟต์แวร์บริการ (SaaS)',
      nameEn: 'SaaS',
      slug: 'saas',
      sortOrder: 2,
    },
    {
      nameTh: 'ระบบขายหน้าร้าน (POS)',
      nameEn: 'POS',
      slug: 'pos',
      sortOrder: 3,
    },
    {
      nameTh: 'เว็บไซต์ธุรกิจ',
      nameEn: 'Business Website',
      slug: 'business-website',
      sortOrder: 4,
    },
    {
      nameTh: 'การศึกษา',
      nameEn: 'Education',
      slug: 'education',
      sortOrder: 5,
    },
  ];

  const categoryMap = new Map<string, string>();
  for (const cat of categoriesData) {
    const record = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
    categoryMap.set(cat.slug, record.id);
  }

  // Initial 5 projects from plan.md Section 1.3 (seeded as DRAFT until details are confirmed)
  const initialProjects = [
    {
      nameTh: 'Smart Farm',
      nameEn: 'Smart Farm',
      slug: 'smart-farm',
      shortDescriptionTh: 'ระบบบริหารจัดการฟาร์มอัจฉริยะ (รอเพิ่มเติมรายละเอียด)',
      shortDescriptionEn: 'Smart Farm management system (details pending confirmation).',
      liveUrl: 'https://smart-farm.next-th.com',
      categorySlug: 'agriculture',
      sortOrder: 1,
    },
    {
      nameTh: 'KaichonPlus',
      nameEn: 'KaichonPlus',
      slug: 'kaichon-plus',
      shortDescriptionTh: 'แพลตฟอร์ม SaaS (รอเพิ่มเติมรายละเอียด)',
      shortDescriptionEn: 'SaaS platform (details pending confirmation).',
      liveUrl: 'https://kaichon-plus.com',
      categorySlug: 'saas',
      sortOrder: 2,
    },
    {
      nameTh: 'KaichonPlus POS',
      nameEn: 'KaichonPlus POS',
      slug: 'kaichon-plus-pos',
      shortDescriptionTh: 'ระบบขายหน้าร้าน POS (รอเพิ่มเติมรายละเอียด)',
      shortDescriptionEn: 'Point of Sale system (details pending confirmation).',
      liveUrl: 'https://pos.kaichon-plus.com',
      categorySlug: 'pos',
      sortOrder: 3,
    },
    {
      nameTh: 'CRS Massage',
      nameEn: 'CRS Massage',
      slug: 'crs-massage',
      shortDescriptionTh: 'เว็บไซต์ธุรกิจบริการนวด (รอเพิ่มเติมรายละเอียด)',
      shortDescriptionEn: 'Business website for massage service (details pending confirmation).',
      liveUrl: 'https://crsmassage.com',
      categorySlug: 'business-website',
      sortOrder: 4,
    },
    {
      nameTh: 'SEAI SSKRU',
      nameEn: 'SEAI SSKRU',
      slug: 'seai-sskru',
      shortDescriptionTh: 'ระบบด้านการศึกษา SEAI SSKRU (รอเพิ่มเติมรายละเอียด)',
      shortDescriptionEn: 'Education platform SEAI SSKRU (details pending confirmation).',
      liveUrl: 'https://seai.sci-sskru.com',
      categorySlug: 'education',
      sortOrder: 5,
    },
  ];

  for (const proj of initialProjects) {
    const categoryId = categoryMap.get(proj.categorySlug);
    if (!categoryId) continue;

    await prisma.project.upsert({
      where: { slug: proj.slug },
      update: {},
      create: {
        nameTh: proj.nameTh,
        nameEn: proj.nameEn,
        slug: proj.slug,
        shortDescriptionTh: proj.shortDescriptionTh,
        shortDescriptionEn: proj.shortDescriptionEn,
        liveUrl: proj.liveUrl,
        categoryId,
        status: ProjectStatus.COMPLETED,
        visibility: ProjectVisibility.DRAFT,
        isFeatured: false,
        sortOrder: proj.sortOrder,
      },
    });
  }

  const defaultSettings = [
    { key: 'siteTitleTh', value: 'พอร์ตโฟลิโอนักพัฒนาซอฟต์แวร์' },
    { key: 'siteTitleEn', value: 'Personal Developer Portfolio' },
    {
      key: 'siteDescriptionTh',
      value: 'Transforming Ideas Into Digital Solutions.',
    },
    {
      key: 'siteDescriptionEn',
      value: 'Transforming Ideas Into Digital Solutions.',
    },
    { key: 'defaultLanguage', value: 'th' },
    { key: 'maintenanceMode', value: 'false' },
  ];

  for (const setting of defaultSettings) {
    await prisma.setting.upsert({
      where: { key: setting.key },
      update: {},
      create: setting,
    });
  }
}

main()
  .catch((error: unknown) => {
    console.error('Seed error:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

