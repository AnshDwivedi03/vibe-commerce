// api/products.js
// GET /api/products - Returns all products

const products = [
  {
    _id: '1',
    name: 'Wireless Headphones',
    price: 1999,
    original_price: 2999,
    category: 'Electronics',
    emoji: '🎧',
    stock: 50,
    rating: 5
  },
  {
    _id: '2',
    name: 'Smart Watch',
    price: 4999,
    original_price: 7999,
    category: 'Electronics',
    emoji: '⌚',
    stock: 30,
    rating: 4
  },
  {
    _id: '3',
    name: 'Laptop Backpack',
    price: 1299,
    original_price: 1999,
    category: 'Accessories',
    emoji: '🎒',
    stock: 100,
    rating: 5
  },
  {
    _id: '4',
    name: 'USB-C Hub',
    price: 899,
    original_price: 1499,
    category: 'Electronics',
    emoji: '🔌',
    stock: 75,
    rating: 4
  },
  {
    _id: '5',
    name: 'LED Desk Lamp',
    price: 749,
    original_price: 1299,
    category: 'Home',
    emoji: '💡',
    stock: 60,
    rating: 5
  },
  {
    _id: '6',
    name: 'Bluetooth Speaker',
    price: 1499,
    original_price: 2499,
    category: 'Electronics',
    emoji: '🔊',
    stock: 45,
    rating: 4
  },
  {
    _id: '7',
    name: 'Phone Stand',
    price: 499,
    original_price: 799,
    category: 'Accessories',
    emoji: '📱',
    stock: 120,
    rating: 5
  },
  {
    _id: '8',
    name: 'Mechanical Keyboard',
    price: 3299,
    original_price: 5499,
    category: 'Electronics',
    emoji: '⌨️',
    stock: 35,
    rating: 5
  }
];

export default function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method === 'GET') {
    return res.status(200).json(products);
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
