// api/checkout.js
// POST /api/checkout - Process checkout and create order

// In-memory storage
const orders = [];

function generateOrderId() {
  return 'VIB' + Math.random().toString(36).substr(2, 9).toUpperCase();
}

function getCorsHeaders() {
  return {
    'Access-Control-Allow-Credentials': 'true',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,OPTIONS,PATCH,DELETE,POST,PUT',
    'Access-Control-Allow-Headers': 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  };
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

  if (req.method === 'POST') {
    const { customerName, customerEmail, customerPhone, cartItems, userId } = req.body;

    // Validate
    if (!customerName || !customerEmail) {
      return res.status(400).json({ error: 'Name and email required' });
    }

    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }

    // Calculate total
    const total = cartItems.reduce((sum, item) => {
      return sum + (item.price * item.quantity);
    }, 0);

    // Create order
    const order = {
      orderId: generateOrderId(),
      customerName,
      customerEmail,
      customerPhone: customerPhone || '',
      items: cartItems,
      total,
      timestamp: new Date().toISOString(),
      status: 'confirmed'
    };

    // Store order
    orders.push(order);

    return res.status(201).json({
      success: true,
      order
    });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
