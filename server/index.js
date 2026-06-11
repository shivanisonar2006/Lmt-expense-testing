// AI Financial Twin - Express.js API Server
const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'aether_secret_key_1337';

// Middleware
app.use(cors());
app.use(express.json());

// In-Memory Database Fallback for Hackathon/Demo Portability
let memoryUsers = [
  { id: 'u1', name: 'Demo User', email: 'demo@aether.ai', passwordHash: '$2a$10$Wp4X3bL.m9.zF6XvVfU2euwD29Z6Z.t5E9L.8QyG.nFwQ93q5l1pG' } // pwd: password123
];

let memoryTransactions = [
  { id: '1', userId: 'u1', desc: 'Monthly Salary', amount: 3500.00, type: 'income', category: 'salary', date: '2026-06-01', tag: 'primary', mood: 'Excited', paymentMethod: 'Bank Transfer' },
  { id: '2', userId: 'u1', desc: 'Whole Foods Groceries', amount: 142.50, type: 'expense', category: 'food', date: '2026-06-03', tag: 'weekly', mood: 'Happy', paymentMethod: 'Credit Card' },
  { id: '3', userId: 'u1', desc: 'Electric & Gas Bill', amount: 88.00, type: 'expense', category: 'utilities', date: '2026-06-04', tag: 'auto-pay', mood: 'Tired', paymentMethod: 'Direct Debit' },
  { id: '4', userId: 'u1', desc: 'Uber ride to Office', amount: 24.00, type: 'expense', category: 'transport', date: '2026-06-05', tag: 'commute', mood: 'Stressed', paymentMethod: 'UPI' },
  { id: '5', userId: 'u1', desc: 'Stock Dividends', amount: 150.00, type: 'income', category: 'investments', date: '2026-06-07', tag: 'passive', mood: 'Excited', paymentMethod: 'Brokerage' },
  { id: '6', userId: 'u1', desc: 'Cinema & Snacks', amount: 45.00, type: 'expense', category: 'entertainment', date: '2026-06-08', tag: 'weekend', mood: 'Happy', paymentMethod: 'Cash' },
  { id: '7', userId: 'u1', desc: 'Running Shoes', amount: 110.00, type: 'expense', category: 'shopping', date: '2026-06-09', tag: 'fitness', mood: 'Excited', paymentMethod: 'Credit Card' }
];

let memoryBudgets = {
  u1: {
    food: 350,
    shopping: 200,
    utilities: 150,
    entertainment: 100,
    transport: 120,
    health: 100,
    other: 100
  }
};

let memoryGoals = [
  { id: 'g1', userId: 'u1', title: 'Developer Laptop', target: 90000, current: 35000, category: 'Laptop', date: '2026-12-31' },
  { id: 'g2', userId: 'u1', title: 'Europe Trip 2027', target: 150000, current: 20000, category: 'Trip', date: '2027-06-30' }
];

// MongoDB Connection (Optional Fallback)
let isMongoConnected = false;
const MONGO_URI = process.env.MONGO_URI;

if (MONGO_URI) {
  mongoose.connect(MONGO_URI)
    .then(() => {
      console.log('MongoDB connected successfully.');
      isMongoConnected = true;
    })
    .catch(err => {
      console.warn('MongoDB connection failed. Falling back to In-Memory DB Mode.', err.message);
    });
} else {
  console.log('No MONGO_URI env variable set. Operating in In-Memory DB Mode.');
}

// --- JWT AUTH MIDDLEWARE ---
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) return res.status(401).json({ message: 'Access Token required' });
  
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: 'Invalid or expired token' });
    req.user = user;
    next();
  });
};

// --- AUTHENTICATION ROUTES ---
app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const emailLower = email.toLowerCase();
  const userExists = memoryUsers.find(u => u.email === emailLower);
  if (userExists) {
    return res.status(400).json({ message: 'User already exists' });
  }

  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash(password, salt);
  const newUserId = 'u' + (memoryUsers.length + 1);

  const newUser = { id: newUserId, name, email: emailLower, passwordHash };
  memoryUsers.push(newUser);

  // Initialize empty budget and templates
  memoryBudgets[newUserId] = {
    food: 300, shopping: 150, utilities: 150, entertainment: 100, transport: 100, health: 100, other: 100
  };

  const token = jwt.sign({ id: newUserId, email: emailLower, name }, JWT_SECRET, { expiresIn: '7d' });
  res.status(201).json({ token, user: { id: newUserId, name, email: emailLower } });
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password required' });
  }

  const emailLower = email.toLowerCase();
  const user = memoryUsers.find(u => u.email === emailLower);
  if (!user) {
    return res.status(400).json({ message: 'Invalid credentials' });
  }

  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (!isMatch) {
    return res.status(400).json({ message: 'Invalid credentials' });
  }

  const token = jwt.sign({ id: user.id, email: user.email, name: user.name }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
});

// --- TRANSACTIONS ROUTES ---
app.get('/api/transactions', authenticateToken, (req, res) => {
  const list = memoryTransactions.filter(t => t.userId === req.user.id);
  res.json(list);
});

app.post('/api/transactions', authenticateToken, (req, res) => {
  const { desc, amount, type, category, date, tag, mood, paymentMethod } = req.body;
  
  if (!desc || !amount || !type || !category || !date) {
    return res.status(400).json({ message: 'Missing transaction parameters' });
  }

  const newTx = {
    id: Date.now().toString(36),
    userId: req.user.id,
    desc,
    amount: parseFloat(amount),
    type,
    category,
    date,
    tag: tag || '',
    mood: mood || 'Happy',
    paymentMethod: paymentMethod || 'Credit Card'
  };

  memoryTransactions.push(newTx);
  res.status(201).json(newTx);
});

app.put('/api/transactions/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const { desc, amount, type, category, date, tag, mood, paymentMethod } = req.body;

  const idx = memoryTransactions.findIndex(t => t.id === id && t.userId === req.user.id);
  if (idx === -1) return res.status(404).json({ message: 'Transaction not found' });

  memoryTransactions[idx] = {
    ...memoryTransactions[idx],
    desc: desc !== undefined ? desc : memoryTransactions[idx].desc,
    amount: amount !== undefined ? parseFloat(amount) : memoryTransactions[idx].amount,
    type: type !== undefined ? type : memoryTransactions[idx].type,
    category: category !== undefined ? category : memoryTransactions[idx].category,
    date: date !== undefined ? date : memoryTransactions[idx].date,
    tag: tag !== undefined ? tag : memoryTransactions[idx].tag,
    mood: mood !== undefined ? mood : memoryTransactions[idx].mood,
    paymentMethod: paymentMethod !== undefined ? paymentMethod : memoryTransactions[idx].paymentMethod
  };

  res.json(memoryTransactions[idx]);
});

app.delete('/api/transactions/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const idx = memoryTransactions.findIndex(t => t.id === id && t.userId === req.user.id);
  
  if (idx === -1) return res.status(404).json({ message: 'Transaction not found' });
  
  const deleted = memoryTransactions.splice(idx, 1);
  res.json({ message: 'Transaction deleted', item: deleted[0] });
});

// --- BUDGETS ROUTES ---
app.get('/api/budgets', authenticateToken, (req, res) => {
  const userBudget = memoryBudgets[req.user.id] || {
    food: 300, shopping: 150, utilities: 150, entertainment: 100, transport: 100, health: 100, other: 100
  };
  res.json(userBudget);
});

app.post('/api/budgets', authenticateToken, (req, res) => {
  const budgetsInput = req.body;
  memoryBudgets[req.user.id] = {
    ...memoryBudgets[req.user.id],
    ...budgetsInput
  };
  res.json(memoryBudgets[req.user.id]);
});

// --- GOALS ROUTES ---
app.get('/api/goals', authenticateToken, (req, res) => {
  const list = memoryGoals.filter(g => g.userId === req.user.id);
  res.json(list);
});

app.post('/api/goals', authenticateToken, (req, res) => {
  const { title, target, current, category, date } = req.body;
  if (!title || !target || !category) {
    return res.status(400).json({ message: 'Missing goal parameters' });
  }

  const newGoal = {
    id: Date.now().toString(36),
    userId: req.user.id,
    title,
    target: parseFloat(target),
    current: parseFloat(current || 0),
    category,
    date: date || new Date().toISOString().split('T')[0]
  };

  memoryGoals.push(newGoal);
  res.status(201).json(newGoal);
});

app.put('/api/goals/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const { title, target, current, category, date } = req.body;

  const idx = memoryGoals.findIndex(g => g.id === id && g.userId === req.user.id);
  if (idx === -1) return res.status(404).json({ message: 'Goal not found' });

  memoryGoals[idx] = {
    ...memoryGoals[idx],
    title: title !== undefined ? title : memoryGoals[idx].title,
    target: target !== undefined ? parseFloat(target) : memoryGoals[idx].target,
    current: current !== undefined ? parseFloat(current) : memoryGoals[idx].current,
    category: category !== undefined ? category : memoryGoals[idx].category,
    date: date !== undefined ? date : memoryGoals[idx].date
  };

  res.json(memoryGoals[idx]);
});

app.delete('/api/goals/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const idx = memoryGoals.findIndex(g => g.id === id && g.userId === req.user.id);
  
  if (idx === -1) return res.status(404).json({ message: 'Goal not found' });
  
  const deleted = memoryGoals.splice(idx, 1);
  res.json({ message: 'Goal deleted', item: deleted[0] });
});

// App Initialization
app.listen(PORT, () => {
  console.log(`AI Financial Twin API Server listening on port ${PORT}`);
});
