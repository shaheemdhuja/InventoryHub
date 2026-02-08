# InventoryHub

> **Initial commit** - Full-stack inventory management demo with React + Express.

## Project Overview

InventoryHub is a minimal full-stack web application for managing inventory. It demonstrates frontend–backend integration using a REST API with JSON responses.

### Tech Stack

- **Frontend:** React (Vite), fetch API
- **Backend:** Node.js, Express
- **Database:** In-memory array (no external DB required)
- **API:** REST, JSON

### Features

- **Add item** — Name and quantity
- **View all items** — List of inventory
- **Delete item** — Remove by ID

## How Frontend Communicates with Backend

1. **React frontend** runs on `http://localhost:5173` (Vite dev server)
2. **Express backend** runs on `http://localhost:5000`
3. **Vite proxy** forwards `/api` requests from the client to the backend, avoiding CORS issues in development
4. **React** uses `fetch()` to call:
   - `GET /api/items` — Fetch all items
   - `POST /api/items` — Add new item (body: `{ name, quantity }`)
   - `DELETE /api/items/:id` — Remove item

All responses follow the standard JSON format below.

## Example JSON Response

**Success (GET /api/items):**
```json
{
  "success": true,
  "message": "Items retrieved successfully",
  "data": [
    { "id": 1, "name": "Sample Item", "quantity": 10 }
  ]
}
```

**Success (POST /api/items):**
```json
{
  "success": true,
  "message": "Item added successfully",
  "data": { "id": 2, "name": "New Item", "quantity": 5 }
}
```

**Error:**
```json
{
  "success": false,
  "message": "Item name is required and must be a non-empty string",
  "data": null
}
```

## Performance Optimizations

- **Single fetch on mount** — Items loaded once via `useEffect` with stable `fetchItems` (wrapped in `useCallback`)
- **No redundant API calls** — Add/delete operations update local state after successful response instead of refetching full list
- **Efficient useEffect** — Empty dependency array for initial load; `fetchItems` memoized to prevent unnecessary effect runs

## Microsoft Copilot – Reflective Summary

### Integration

- **CORS:** Added `cors` middleware to allow cross-origin requests from React (different port = different origin)
- **API URLs:** Corrected fetch URLs to use `/api` with Vite proxy instead of hardcoded `localhost:5000`

### Debugging

- **CORS errors:** Resolved by enabling CORS on Express and using Vite proxy for dev
- **Incorrect API calls:** Fixed POST body format (`Content-Type: application/json`) and DELETE URL construction
- **JSON parsing errors:** Ensured `express.json()` on server; frontend parses `res.json()` and checks `success` before using `data`

### JSON Handling

- All responses use `{ success, message, data }` format
- Frontend validates `success` and `message` before updating state
- Error responses surface `message` to the user

### Performance Improvement

- Optimized initial load to single fetch instead of multiple
- Used `useCallback` for `fetchItems` to avoid unnecessary re-renders
- Local state updates on add/delete instead of full refetch

## Running the Project

### Backend

```bash
cd server
npm install
npm start
```

### Frontend

```bash
cd client
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.
