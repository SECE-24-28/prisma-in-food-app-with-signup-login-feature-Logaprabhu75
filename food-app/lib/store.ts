export type User = { id: number; name: string; email: string; password: string }
export type MenuItem = { id: number; name: string; category: string; price: number; image: string; rating: number; description: string }
export type CartItem = { id: number; userId: number; menuItemId: number; quantity: number }

const g = globalThis as any

export const users: User[] = g._users ?? (g._users = [])
export const menuItems: MenuItem[] = g._menu ?? (g._menu = [
  { id: 1,  name: 'Butter Chicken',        category: 'North Indian', price: 420,  image: '🍛', rating: 4.8, description: 'Tender chicken simmered in rich tomato-butter-cream gravy. Best with garlic naan.' },
  { id: 2,  name: 'Hyderabadi Biryani',    category: 'Biryani',      price: 550,  image: '🍚', rating: 4.9, description: 'Dum-cooked basmati rice layered with spiced chicken, saffron & caramelised onions.' },
  { id: 3,  name: 'Masala Dosa',           category: 'South Indian', price: 180,  image: '🫓', rating: 4.6, description: 'Crispy golden crepe stuffed with spiced potato masala, served with sambar & chutney.' },
  { id: 4,  name: 'Paneer Tikka',          category: 'Starter',      price: 380,  image: '🧀', rating: 4.5, description: 'Tandoor-grilled paneer cubes marinated in yogurt & spices with peppers and onions.' },
  { id: 5,  name: 'Chole Bhature',         category: 'North Indian', price: 220,  image: '🫘', rating: 4.4, description: 'Spicy Punjab-style chickpea curry served with two fluffy deep-fried bhature.' },
  { id: 6,  name: 'Dal Makhani',           category: 'North Indian', price: 320,  image: '🥣', rating: 4.7, description: 'Black lentils slow-cooked overnight with butter, cream and aromatic spices.' },
  { id: 7,  name: 'Chicken Biryani',       category: 'Biryani',      price: 480,  image: '🍗', rating: 4.8, description: 'Fragrant basmati rice cooked with juicy chicken pieces and whole spices.' },
  { id: 8,  name: 'Idli Sambar',           category: 'South Indian', price: 120,  image: '🫙', rating: 4.5, description: 'Soft steamed rice cakes served with piping hot sambar and three chutneys.' },
  { id: 9,  name: 'Palak Paneer',          category: 'North Indian', price: 340,  image: '🥬', rating: 4.6, description: 'Fresh cottage cheese cubes in a smooth, spiced spinach gravy.' },
  { id: 10, name: 'Mutton Rogan Josh',     category: 'Kashmiri',     price: 620,  image: '🍖', rating: 4.9, description: 'Slow-braised mutton in Kashmiri red chilli and whole spice gravy.' },
  { id: 11, name: 'Pav Bhaji',             category: 'Street Food',  price: 160,  image: '🧆', rating: 4.5, description: 'Spiced mashed vegetable curry served with buttered toasted pav buns.' },
  { id: 12, name: 'Gulab Jamun',           category: 'Dessert',      price: 120,  image: '🍮', rating: 4.7, description: 'Soft khoya dumplings soaked in rose & cardamom sugar syrup, served warm.' },
])
export const cart: CartItem[] = g._cart ?? (g._cart = [])
export let nextUserId: number = g._nextUserId ?? (g._nextUserId = 1)
export let nextCartId: number = g._nextCartId ?? (g._nextCartId = 1)

export function incUserId() { return (g._nextUserId = ++g._nextUserId) }
export function incCartId() { return (g._nextCartId = ++g._nextCartId) }
