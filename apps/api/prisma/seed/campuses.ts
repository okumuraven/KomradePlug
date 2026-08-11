import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const campuses = [
  { name: 'University of Nairobi', slug: 'uon', location: 'Nairobi' },
  { name: 'Kenyatta University', slug: 'ku', location: 'Nairobi/Kiambu' },
  { name: 'JKUAT', slug: 'jkuat', location: 'Juja' },
  { name: 'Strathmore University', slug: 'strathmore', location: 'Nairobi' },
  { name: 'Daystar University', slug: 'daystar', location: 'Nairobi/Athi River' },
  { name: 'Moi University', slug: 'moi', location: 'Eldoret' },
  { name: 'Egerton University', slug: 'egerton', location: 'Njoro' },
  { name: 'Maseno University', slug: 'maseno', location: 'Kisumu' },
  { name: 'Technical University of Kenya', slug: 'tuk', location: 'Nairobi' },
  { name: 'USIU-Africa', slug: 'usiu', location: 'Nairobi' },
  { name: 'Mount Kenya University', slug: 'mku', location: 'Thika' },
  { name: 'Catholic University of Eastern Africa', slug: 'cuea', location: 'Nairobi' },
  { name: 'Dedan Kimathi University of Technology', slug: 'dekut', location: 'Nyeri' },
  { name: 'Multimedia University of Kenya', slug: 'mmu', location: 'Nairobi' },
  { name: 'Pan African Christian University', slug: 'pac', location: 'Nairobi' },
  { name: 'Riara University', slug: 'riara', location: 'Nairobi' },
  { name: 'Africa International University', slug: 'aiu', location: 'Nairobi' },
  { name: 'Zetech University', slug: 'zetech', location: 'Ruiru' },
  { name: 'KCA University', slug: 'kca', location: 'Nairobi' },
  { name: 'Machakos University', slug: 'mksu', location: 'Machakos' },
];

async function main() {
  console.log('Seeding campuses...');
  for (const campus of campuses) {
    await prisma.campus.upsert({
      where: { slug: campus.slug },
      update: {},
      create: campus,
    });
  }
  console.log('Seeding completed.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
