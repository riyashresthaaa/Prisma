import { PrismaClient } from '../generated/prisma';
const prisma = new PrismaClient();

// async function main() {
//   const user = await prisma.user.create({
//     data: {
//       name: 'riya',
//     },
//   });
//   console.log(user);
// }

// async function main() {
//   const user = await prisma.user.findMany({
//     data: {
//       name: 'riya',
//     },
//   });
//   console.log(users);
// }

// main()
//   .catch((e) => {
//     console.error(e);
//   })
//   .finally(async () => {
//     await prisma.$disconnect();
//   });


// async function main() {
//   const user = await prisma.user.deleteMany()
// }

// main()
//   .catch((e) => {
//     console.error(e);
//   })
//   .finally(async () => {
//     await prisma.$disconnect();
//   });
