const express = require('express');
const cors = require('cors');
const Razorpay = require('razorpay');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize Razorpay
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Routes
app.get('/api/health', (req, res) => {
  res.json({ message: 'Rocket Brains Academy Backend is running!' });
});

// Get payment amount from env
app.get('/api/payment/amount', (req, res) => {
  res.json({ amount: process.env.AMOUNT });
});

// Create Razorpay order
app.post('/api/payment/create-order', async (req, res) => {
  try {
    const amount = parseInt(process.env.AMOUNT) * 100; // Convert to paise
    
    const options = {
      amount: amount,
      currency: 'INR',
      receipt: `receipt_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);
    
    res.json({
      success: true,
      order_id: order.id,
      amount: order.amount,
      currency: order.currency,
      key_id: process.env.RAZORPAY_KEY_ID
    });
  } catch (error) {
    console.error('Order creation failed:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create payment order'
    });
  }
});

// Verify payment (basic implementation)
app.post('/api/payment/verify', (req, res) => {
  const { razorpay_payment_id, razorpay_order_id, razorpay_signature } = req.body;
  
  // In production, verify the signature using crypto
  res.json({
    success: true,
    message: 'Payment verified successfully'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Rocket Brains Academy Backend running at http://localhost:${PORT}`);
});