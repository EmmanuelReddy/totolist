# PostgreSQL Setup Guide

## Quick Setup Steps

### 1. Install PostgreSQL

If you haven't installed PostgreSQL yet:
- **Windows**: Download from [postgresql.org](https://www.postgresql.org/download/windows/)
- **Mac**: `brew install postgresql` or download from postgresql.org
- **Linux**: `sudo apt-get install postgresql` (Ubuntu/Debian) or use your package manager

### 2. Start PostgreSQL Service

**Windows:**
- Open Services (Win + R, type `services.msc`)
- Find "postgresql-x64-XX" (where XX is your version)
- Right-click and select "Start"
- Or use PowerShell: `net start postgresql-x64-XX`

**Mac/Linux:**
```bash
# Mac (Homebrew)
brew services start postgresql

# Linux
sudo systemctl start postgresql
# or
sudo service postgresql start
```

### 3. Create the Database

Open a terminal/command prompt and run:

```bash
# Windows (use psql from PostgreSQL installation)
psql -U postgres

# Mac/Linux
sudo -u postgres psql
```

Then in the PostgreSQL prompt:
```sql
CREATE DATABASE todoapp;
\q
```

Or create it directly from command line:
```bash
# Windows
psql -U postgres -c "CREATE DATABASE todoapp;"

# Mac/Linux
sudo -u postgres psql -c "CREATE DATABASE todoapp;"
```

### 4. Configure Environment Variables

1. Copy `env.example` to `.env`:
   ```bash
   # Windows PowerShell
   Copy-Item env.example .env
   
   # Mac/Linux
   cp env.example .env
   ```

2. Edit `.env` with your PostgreSQL credentials:
   ```
   PORT=5000
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=todoapp
   DB_USER=postgres
   DB_PASSWORD=your_postgres_password
   ```

### 5. Test the Connection

Run the connection test script:
```bash
npm run test-db
```

If successful, you should see:
```
✓ Successfully connected to PostgreSQL!
```

### 6. Start the Server

```bash
npm run dev
```

## Troubleshooting

### Connection Refused Error

**Problem**: `ECONNREFUSED` error

**Solutions**:
1. Check if PostgreSQL is running:
   - Windows: Check Services app
   - Mac/Linux: `sudo systemctl status postgresql`
2. Verify the port (default is 5432)
3. Check firewall settings

### Authentication Failed

**Problem**: `28P01` error

**Solutions**:
1. Verify username and password in `.env`
2. Check PostgreSQL authentication settings in `pg_hba.conf`
3. Try resetting the postgres password:
   ```sql
   ALTER USER postgres WITH PASSWORD 'new_password';
   ```

### Database Does Not Exist

**Problem**: `3D000` error

**Solution**: Create the database (see step 3 above)

### Finding Your PostgreSQL Password

If you forgot your PostgreSQL password:
- Check if you set it during installation
- Default user is usually `postgres`
- You may need to reset it or check your installation notes

## Alternative: Using Docker

If you prefer using Docker:

```bash
docker run --name todoapp-postgres \
  -e POSTGRES_PASSWORD=yourpassword \
  -e POSTGRES_DB=todoapp \
  -p 5432:5432 \
  -d postgres
```

Then update your `.env`:
```
DB_PASSWORD=yourpassword
```

