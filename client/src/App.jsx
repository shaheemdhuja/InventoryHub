/**
 * InventoryHub - React Frontend
 *
 * Microsoft Copilot helped with:
 * - API calls: Correct fetch URL (use /api in dev with proxy, or full URL)
 * - Error handling: Parse response.json() only when response.ok; handle network errors
 * - Performance: Single useEffect with empty deps to load items once; avoid redundant fetches
 */

import { useState, useEffect, useCallback } from 'react';
import './App.css';

const API_BASE = '/api'; // Vite proxy forwards /api to localhost:5000

function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');

  // Performance (Copilot): Load items once on mount. useCallback prevents unnecessary re-fetches.
  const fetchItems = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/items`);
      const json = await res.json(); // JSON parsing: always parse and check success

      if (!res.ok) {
        throw new Error(json.message || 'Failed to fetch items');
      }
      if (!json.success) {
        throw new Error(json.message || 'API error');
      }

      setItems(json.data || []);
    } catch (err) {
      setError(err.message || 'Network error');
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    setError(null);
    try {
      const res = await fetch(`${API_BASE}/items`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), quantity: parseInt(quantity) || 0 }),
      });

      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.message || 'Failed to add item');
      }
      if (!json.success) {
        throw new Error(json.message || 'API error');
      }

      setItems((prev) => [...prev, json.data]);
      setName('');
      setQuantity('');
    } catch (err) {
      setError(err.message || 'Network error');
    }
  };

  const handleDelete = async (id) => {
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/items/${id}`, { method: 'DELETE' });
      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.message || 'Failed to delete item');
      }
      if (!json.success) {
        throw new Error(json.message || 'API error');
      }

      setItems((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(err.message || 'Network error');
    }
  };

  return (
    <div className="app">
      <header>
        <h1>InventoryHub</h1>
      </header>

      {error && <div className="error">{error}</div>}

      <form onSubmit={handleAdd} className="form">
        <input
          type="text"
          placeholder="Item name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Quantity"
          min="0"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
        <button type="submit">Add Item</button>
      </form>

      <section className="list">
        <h2>Inventory</h2>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <ul>
            {items.map((item) => (
              <li key={item.id}>
                <span>{item.name} — {item.quantity}</span>
                <button onClick={() => handleDelete(item.id)}>Delete</button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default App;
