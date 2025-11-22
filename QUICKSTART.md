# Quick Start Guide

## Running the Application

You need to run both the **backend** and **frontend** in separate terminal windows.

### Option 1: Manual (Two Terminal Windows)

#### Terminal 1 - Backend:
```bash
cd backend
npm run dev
```
Backend will run on: `http://localhost:5000`

#### Terminal 2 - Frontend:
```bash
cd frontend
npm start
```
Frontend will run on: `http://localhost:3000` (opens automatically in browser)

---

### Option 2: Using PowerShell (Run Both in Background)

#### Start Backend:
```powershell
cd backend
Start-Process powershell -ArgumentList "-NoExit", "-Command", "npm run dev"
```

#### Start Frontend:
```powershell
cd frontend
Start-Process powershell -ArgumentList "-NoExit", "-Command", "npm start"
```

---

## Verify Everything is Working

1. **Backend**: Check `http://localhost:5000/api/todos` - should return `[]` (empty array)
2. **Frontend**: Should open automatically at `http://localhost:3000`
3. **Test**: Try adding a todo in the frontend - it should appear and be saved to your Supabase database

---

## Troubleshooting

- **Backend won't start**: Make sure your `.env` file in `backend/` has the correct `DATABASE_URL`
- **Frontend can't connect**: Make sure backend is running on port 5000
- **Port already in use**: Stop other applications using ports 3000 or 5000

