import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  await prisma.menuItem.deleteMany()
  await prisma.menuItem.createMany({
    data: [
      { name: 'Margherita Pizza', category: 'Pizza', price: 12.99, image: '🍕', rating: 4.5 },
      { name: 'Pepperoni Pizza', category: 'Pizza', price: 14.99, image: '🍕', rating: 4.7 },
      { name: 'Chicken Burger', category: 'Burger', price: 9.99, image: '🍔', rating: 4.3 },
      { name: 'Veggie Burger', category: 'Burger', price: 8.49, image: '🍔', rating: 4.1 },
      { name: 'Pasta Carbonara', category: 'Pasta', price: 11.99, image: '🍝', rating: 4.6 },
      { name: 'Penne Arrabiata', category: 'Pasta', price: 10.49, image: '🍝', rating: 4.2 },
      { name: 'Caesar Salad', category: 'Salad', price: 7.99, image: '🥗', rating: 4.0 },
      { name: 'Greek Salad', category: 'Salad', price: 8.99, image: '🥗', rating: 4.4 },
      { name: 'Mango Lassi', category: 'Drinks', price: 3.99, image: '🥤', rating: 4.8 },
      { name: 'Lemonade', category: 'Drinks', price: 2.99, image: '🍋', rating: 4.3 },
    ],
  })
  console.log('Seeded menu items')
}

main().catch(console.error).finally(() => prisma.$disconnect())
