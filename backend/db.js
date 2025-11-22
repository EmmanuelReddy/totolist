const { Pool } = require('pg');
require('dotenv').config();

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

// Test database connection
async function testConnection() {
  try {
    await pool.query('SELECT NOW()');
    return true;
  } catch (error) {
    return false;
  }
}

// Initialize database - create table if it doesn't exist
async function init() {
  try {
    // Test connection first
    const isConnected = await testConnection();
    if (!isConnected) {
      throw new Error('Cannot connect to PostgreSQL database. Please check:\n' +
        '1. PostgreSQL is installed and running\n' +
        '2. Database "todoapp" exists (CREATE DATABASE todoapp;)\n' +
        '3. .env file has correct credentials\n' +
        '4. PostgreSQL service is started');
    }

    await pool.query(`
      CREATE TABLE IF NOT EXISTS todos (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        completed BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✓ Database initialized successfully');
  } catch (error) {
    if (error.code === 'ECONNREFUSED') {
      console.error('\n❌ PostgreSQL Connection Error:');
      console.error('   PostgreSQL is not running or not accessible.');
      console.error('\n   To fix this:');
      console.error('   1. Make sure PostgreSQL is installed');
      console.error('   2. Start PostgreSQL service:');
      console.error('      - Windows: Open Services and start "postgresql-x64-XX"');
      console.error('      - Or run: net start postgresql-x64-XX');
      console.error('   3. Create the database: psql -U postgres -c "CREATE DATABASE todoapp;"');
      console.error('   4. Check your .env file has correct credentials\n');
    } else if (error.code === '3D000') {
      console.error('\n❌ Database Error:');
      console.error('   Database "todoapp" does not exist.');
      console.error('\n   To fix this:');
      console.error('   Run: psql -U postgres -c "CREATE DATABASE todoapp;"\n');
    } else if (error.code === '28P01') {
      console.error('\n❌ Authentication Error:');
      console.error('   Invalid username or password.');
      console.error('   Check your .env file credentials.\n');
    } else {
      console.error('\n❌ Database Error:', error.message);
    }
    throw error;
  }
}

// Query helper function
const query = (text, params) => pool.query(text, params);

module.exports = {
  query,
  init,
  pool
};

