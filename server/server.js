/**
 * InventoryHub - Express Backend Server
 * Provides REST API for inventory management.
 *
 * Microsoft Copilot helped with:
 * - CORS: Added cors middleware to allow React frontend (different origin) to communicate
 * - JSON parsing: Ensured express.json() middleware for request body parsing
 */

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// ===== MIDDLEWARE =====
// CORS fix (Copilot): Without this, browser blocks requests from React (localhost:5173) to API (localhost:5000)
// due to same-origin policy. Enabling CORS allows cross-origin requests.
app.use(cors());

// JSON body parser (Copilot): Required for POST requests to parse JSON body
app.use(express.json());

// ===== IN-MEMORY STORAGE =====
let items = [
  { id: 1, name: 'Sample Item', quantity: 10 },
];
let nextId = 2;

// ===== API ROUTES =====

// GET /api/items - Fetch all inventory items
app.get('/api/items', async (req, res) => {
  try {
    res.json({
      success: true,
      message: 'Items retrieved successfully',
      data: items,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch items',
      data: null,
    });
  }
});

// POST /api/items - Add new item
app.post('/api/items', async (req, res) => {
  try {
    const { name, quantity } = req.body;

    // Validation (Copilot): Guard against missing/invalid input to prevent JSON parsing issues
    if (!name || typeof name !== 'string' || name.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Item name is required and must be a non-empty string',
        data: null,
      });
    }

    const qty = parseInt(quantity, 10);
    if (isNaN(qty) || qty < 0) {
      return res.status(400).json({
        success: false,
        message: 'Quantity must be a non-negative number',
        data: null,
      });
    }

    const newItem = {
      id: nextId++,
      name: name.trim(),
      quantity: qty,
    };
    items.push(newItem);

    res.status(201).json({
      success: true,
      message: 'Item added successfully',
      data: newItem,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to add item',
      data: null,
    });
  }
});

// DELETE /api/items/:id - Remove item by ID
app.delete('/api/items/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid item ID',
        data: null,
      });
    }

    const index = items.findIndex((item) => item.id === id);
    if (index === -1) {
      return res.status(404).json({
        success: false,
        message: 'Item not found',
        data: null,
      });
    }

    const deleted = items.splice(index, 1)[0];
    res.json({
      success: true,
      message: 'Item deleted successfully',
      data: deleted,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to delete item',
      data: null,
    });
  }
});

// ===== START SERVER =====
app.listen(PORT, () => {
  console.log(`InventoryHub API running at http://localhost:${PORT}`);
});
