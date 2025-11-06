// api/cart.js
// GET /api/cart - Get cart
// POST /api/cart - Add to cart
// PUT /api/cart - Update quantity
// DELETE /api/cart - Remove item

// In-memory storage (resets on deploy, but works for demo)
const carts = {};

const products = [
  { _id: '1', name: 'Wireless Headphones', price: 1999, emoji: '🎧' },
  { _id: '2', name: 'Smart Watch', price: 4999, emoji: '⌚' },
  { _id: '3', name: 'Laptop Backpack', price: 1299, emoji: '🎒' },
  { _id: '4', name: 'USB-C Hub', price: 899, emoji: '🔌' },
  { _id: '5', name: 'LED Desk Lamp', price: 749, emoji: '💡' },
  { _id: '6', name: 'Bluetooth Speaker', price: 1499, emoji: '🔊' },
  { _id: '7', name: 'Phone Stand', price: 499, emoji: '📱' },
  { _id: '8', name: 'Mechanical Keyboard', price: 3299, emoji: '⌨️' }
];

function getCorsHeaders() {
  return {
    'Access-Control-Allow-Credentials': 'true',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,OPTIONS,PATCH,DELETE,POST,PUT',
    'Access-Control-Allow-Headers': 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  };
}

function calculateTotal(items) {
  return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

export default function handler(req, res) {
  // Apply CORS headers
  Object.entries(getCorsHeaders()).forEach(([key, value]) => {
    res.setHeader(key, value);
  });

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  const userId = req.query.userId || 'guest';

  if (req.method === 'GET') {
    // Get cart
    const cart = carts[userId] || { userId, items: [], total: 0 };
    return res.status(200).json(cart);
  }

  if (req.method === 'POST') {
    // Add to cart
    const { productId, quantity } = req.body;

    if (!productId) {
      return res.status(400).json({ error: 'productId required' });
    }

    // Initialize cart if doesn't exist
    if (!carts[userId]) {
      carts[userId] = { userId, items: [], total: 0 };
    }

    // Find product
    const product = products.find(p => p._id === productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Check if already in cart
    const existingItem = carts[userId].items.find(
      item => item.productId === productId
    );

    if (existingItem) {
      existingItem.quantity += quantity || 1;
    } else {
      carts[userId].items.push({
        _id: Math.random().toString(36),
        productId,
        name: product.name,
        price: product.price,
        emoji: product.emoji,
        quantity: quantity || 1
      });
    }

    // Calculate total
    carts[userId].total = calculateTotal(carts[userId].items);

    return res.status(200).json(carts[userId]);
  }

  if (req.method === 'PUT') {
    // Update quantity
    const { itemId, quantity } = req.body;

    if (!carts[userId]) {
      return res.status(404).json({ error: 'Cart not found' });
    }

    const item = carts[userId].items.find(i => i._id === itemId);
    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }

    if (quantity <= 0) {
      carts[userId].items = carts[userId].items.filter(i => i._id !== itemId);
    } else {
      item.quantity = quantity;
    }

    carts[userId].total = calculateTotal(carts[userId].items);

    return res.status(200).json(carts[userId]);
  }

  if (req.method === 'DELETE') {
    // Remove item
    const { itemId } = req.body;

    if (!carts[userId]) {
      return res.status(404).json({ error: 'Cart not found' });
    }

    carts[userId].items = carts[userId].items.filter(i => i._id !== itemId);
    carts[userId].total = calculateTotal(carts[userId].items);

    return res.status(200).json(carts[userId]);
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
