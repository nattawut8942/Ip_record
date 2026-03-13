import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
dotenv.config();

// Create a custom pool that automatically handles dbo. prefix
const createPool = () => {
  const originalPool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'ip_reservation',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    acquireTimeout: 60000,
    timeout: 60000,
  });

  // Wrap the execute method to handle dbo. prefix
  const pool = {
    execute: async (sql, params = []) => {
      const mysqlSql = sql.replace(/dbo\./g, '');
      return await originalPool.execute(mysqlSql, params);
    },
    getConnection: async () => {
      const connection = await originalPool.getConnection();
      const originalExecute = connection.execute;
      connection.execute = async (sql, params = []) => {
        const mysqlSql = sql.replace(/dbo\./g, '');
        return await originalExecute.call(connection, mysqlSql, params);
      };
      return connection;
    },
    end: () => originalPool.end(),
    query: originalPool.query.bind(originalPool),
  };

  return pool;
};

const pool = createPool();

// Test connection
export const testConnection = async () => {
  try {
    const connection = await pool.getConnection();
    await connection.ping();
    connection.release();
    console.log('Database connected successfully');
    return true;
  } catch (error) {
    console.error('Database connection failed:', error.message);
    return false;
  }
};

export default pool;
