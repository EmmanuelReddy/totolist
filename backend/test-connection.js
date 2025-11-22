require('dotenv').config();
const { Pool } = require('pg');

// Use connection string if provided, otherwise fall back to individual parameters
const pool = process.env.DATABASE_URL
  ? new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.DATABASE_URL.includes('supabase') ? { rejectUnauthorized: false } : false
    })
  : new Pool({
      host: process.env.DB_HOST || 'localhost',
      port: process.env.DB_PORT || 5432,
      database: process.env.DB_NAME || 'todoapp',
      user: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD || '',
    });

async function testConnection() {
  console.log('Testing PostgreSQL connection...\n');
  
  if (process.env.DATABASE_URL) {
    // Mask password in connection string for display
    const maskedUrl = process.env.DATABASE_URL.replace(/:([^:@]+)@/, ':***@');
    console.log('Connection string:');
    console.log(`  ${maskedUrl}\n`);
  } else {
    console.log('Connection settings:');
    console.log(`  Host: ${process.env.DB_HOST || 'localhost'}`);
    console.log(`  Port: ${process.env.DB_PORT || 5432}`);
    console.log(`  Database: ${process.env.DB_NAME || 'todoapp'}`);
    console.log(`  User: ${process.env.DB_USER || 'postgres'}`);
    console.log(`  Password: ${process.env.DB_PASSWORD ? '***' : '(not set)'}\n`);
  }

  try {
    // Test basic connection
    const result = await pool.query('SELECT NOW() as current_time, version() as pg_version');
    console.log('✓ Successfully connected to PostgreSQL!');
    console.log(`  Current time: ${result.rows[0].current_time}`);
    console.log(`  PostgreSQL version: ${result.rows[0].pg_version.split(',')[0]}\n`);

    // Check if database exists
    const dbCheck = await pool.query(
      "SELECT datname FROM pg_database WHERE datname = $1",
      [process.env.DB_NAME || 'todoapp']
    );
    
    if (dbCheck.rows.length > 0) {
      console.log(`✓ Database "${process.env.DB_NAME || 'todoapp'}" exists\n`);
    } else {
      console.log(`⚠ Database "${process.env.DB_NAME || 'todoapp'}" does not exist`);
      console.log(`  Create it with: CREATE DATABASE ${process.env.DB_NAME || 'todoapp'};\n`);
    }

    // Check if todos table exists
    try {
      const tableCheck = await pool.query(
        "SELECT EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'todos')"
      );
      if (tableCheck.rows[0].exists) {
        console.log('✓ Table "todos" exists\n');
      } else {
        console.log('⚠ Table "todos" does not exist (will be created on server start)\n');
      }
    } catch (err) {
      console.log('⚠ Could not check for todos table\n');
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Connection failed!\n');
    
    if (error.code === 'ECONNREFUSED') {
      console.error('Error: Cannot connect to PostgreSQL server');
      console.error('\nPossible solutions:');
      console.error('1. Make sure PostgreSQL is installed');
      console.error('2. Start PostgreSQL service:');
      console.error('   Windows: Open Services app and start "postgresql-x64-XX"');
      console.error('   Or run: net start postgresql-x64-XX');
      console.error('   Linux/Mac: sudo systemctl start postgresql (or sudo service postgresql start)');
      console.error('3. Check if PostgreSQL is running on the correct port (default: 5432)');
    } else if (error.code === '3D000') {
      console.error(`Error: Database "${process.env.DB_NAME || 'todoapp'}" does not exist`);
      console.error('\nSolution: Create the database');
      console.error(`  Run: psql -U postgres -c "CREATE DATABASE ${process.env.DB_NAME || 'todoapp'};"`);
    } else if (error.code === '28P01') {
      console.error('Error: Authentication failed');
      console.error('\nSolution: Check your .env file credentials');
      console.error('  Make sure DB_USER and DB_PASSWORD are correct');
    } else {
      console.error('Error:', error.message);
      console.error('Code:', error.code);
    }
    
    process.exit(1);
  }
}

testConnection();

