# Todo Application

A full-stack todo application built with React (frontend), Node.js/Express (backend), and PostgreSQL (database).

## Features

- ✅ Create, read, update, and delete todos
- ✅ Mark todos as complete/incomplete
- ✅ Add descriptions to todos
- ✅ Modern and responsive UI
- ✅ Real-time updates

## Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## Setup Instructions

### 1. Database Setup

**Important**: PostgreSQL must be installed and running before starting the backend.

For detailed setup instructions, see [backend/SETUP.md](backend/SETUP.md)

Quick steps:
1. Install PostgreSQL if you haven't already
2. Start PostgreSQL service (see SETUP.md for platform-specific instructions)
3. Create a new database:
   ```sql
   CREATE DATABASE todoapp;
   ```

### 2. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory (use `env.example` as a template):
   - Copy `env.example` to `.env`
   - Update with your PostgreSQL connection string:
     ```
     PORT=5000
     DATABASE_URL=postgresql://user:password@host:port/database
     ```
   - Or use individual parameters (see `env.example` for both options)

5. Start the backend server:
   ```bash
   npm run dev
   ```
   The server will run on `http://localhost:5000`

### 3. Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```
   The app will open in your browser at `http://localhost:3000`

## Project Structure

```
todoapp/
├── backend/
│   ├── db.js              # Database connection and initialization
│   ├── server.js          # Express server and API routes
│   ├── package.json       # Backend dependencies
│   └── .env.example       # Environment variables template
├── frontend/
│   ├── public/
│   │   └── index.html     # HTML template
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── AddTodo.js
│   │   │   ├── TodoList.js
│   │   │   └── TodoItem.js
│   │   ├── services/
│   │   │   └── api.js     # API service functions
│   │   ├── App.js         # Main App component
│   │   ├── App.css        # App styles
│   │   ├── index.js       # React entry point
│   │   └── index.css      # Global styles
│   └── package.json       # Frontend dependencies
└── README.md              # This file
```

## API Endpoints

- `GET /api/todos` - Get all todos
- `POST /api/todos` - Create a new todo
- `PUT /api/todos/:id` - Update a todo
- `DELETE /api/todos/:id` - Delete a todo

## Technologies Used

- **Frontend**: React, CSS3
- **Backend**: Node.js, Express.js
- **Database**: PostgreSQL
- **HTTP Client**: Axios

## Deployment

This application is ready for deployment to various platforms. See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions.

### Quick Deploy Options:
- **Frontend**: Vercel, Netlify, GitHub Pages
- **Backend**: Heroku, Railway, Render, DigitalOcean
- **Database**: Supabase, Heroku Postgres, Railway Postgres

### Environment Variables for Production:
- **Backend**: Set `DATABASE_URL` and `FRONTEND_URL` (for CORS)
- **Frontend**: Set `REACT_APP_API_URL` to your backend URL

## License

ISC

