import pool from '../config/database.js';

export class IPService {
  // Get all IP records
  static async getAll() {
    const [rows] = await pool.execute(`
      SELECT id, address, label, owner, type, status, last_seen, 
             reserved, location, project, notes, created_at, updated_at
      FROM dbo.ip_records 
      ORDER BY INET_ATON(address)
    `);
    return rows;
  }

  // Get IP record by ID
  static async getById(id) {
    const [rows] = await pool.execute(`
      SELECT id, address, label, owner, type, status, last_seen,
             reserved, location, project, notes, created_at, updated_at
      FROM dbo.ip_records 
      WHERE id = ?
    `, [id]);
    return rows[0] || null;
  }

  // Get IP record by address
  static async getByAddress(address) {
    const [rows] = await pool.execute(`
      SELECT id, address, label, owner, type, status, last_seen,
             reserved, location, project, notes, created_at, updated_at
      FROM dbo.ip_records 
      WHERE address = ?
    `, [address]);
    return rows[0] || null;
  }

  // Create new IP record
  static async create(data) {
    const { address, label, owner, type, status, reserved, location, project, notes } = data;
    const [result] = await pool.execute(`
      INSERT INTO dbo.ip_records 
      (address, label, owner, type, status, last_seen, reserved, location, project, notes)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [address, label, owner, type, status || 'offline', Date.now(), reserved || false, location, project, notes]);
    
    return this.getById(result.insertId);
  }

  // Update IP record
  static async update(id, data) {
    const { address, label, owner, type, status, reserved, location, project, notes } = data;
    await pool.execute(`
      UPDATE dbo.ip_records 
      SET address = ?, label = ?, owner = ?, type = ?, status = ?, 
          reserved = ?, location = ?, project = ?, notes = ?
      WHERE id = ?
    `, [address, label, owner, type, status, reserved, location, project, notes, id]);
    
    return this.getById(id);
  }

  // Delete IP record
  static async delete(id) {
    const [result] = await pool.execute('DELETE FROM dbo.ip_records WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }

  // Toggle IP status
  static async toggleStatus(id, newStatus) {
    await pool.execute(`
      UPDATE dbo.ip_records 
      SET status = ?, last_seen = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `, [newStatus, Date.now(), id]);
    
    return this.getById(id);
  }

  // Bulk update status (for scan results)
  static async bulkUpdateStatus(updates) {
    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();
      
      for (const update of updates) {
        await connection.execute(`
          UPDATE dbo.ip_records 
          SET status = ?, last_seen = ?, updated_at = CURRENT_TIMESTAMP
          WHERE address = ?
        `, [update.status, update.lastSeen || Date.now(), update.address]);
      }
      
      await connection.commit();
      return true;
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  // Initialize subnet records
  static async initializeSubnet(prefix, startIp = 1, endIp = 254) {
    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();
      
      for (let i = startIp; i <= endIp; i++) {
        const address = `${prefix}.${i}`;
        const label = `Node ${i}`;
        const type = 'Computer';
        const status = Math.random() > 0.4 ? 'online' : 'offline';
        const lastSeen = Date.now() - Math.random() * 45 * 24 * 60 * 60 * 1000;
        
        await connection.execute(`
          INSERT IGNORE INTO dbo.ip_records 
          (address, label, owner, type, status, last_seen, reserved, location, project, notes)
          VALUES (?, ?, '', ?, ?, ?, FALSE, '', '', '')
        `, [address, label, type, status, lastSeen]);
      }
      
      await connection.commit();
      return true;
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  // Get statistics
  static async getStats() {
    const [rows] = await pool.execute(`
      SELECT 
        COUNT(*) as total,
        SUM(CASE WHEN status = 'online' THEN 1 ELSE 0 END) as online,
        SUM(CASE WHEN status = 'offline' THEN 1 ELSE 0 END) as offline,
        SUM(CASE WHEN status = 'reserved' THEN 1 ELSE 0 END) as reserved,
        SUM(CASE WHEN reserved = TRUE THEN 1 ELSE 0 END) as reserved_ips,
        SUM(CASE WHEN owner != '' THEN 1 ELSE 0 END) as assigned
      FROM dbo.ip_records
    `);
    return rows[0];
  }

  // Search IP records
  static async search(query, filters = {}) {
    let sql = `
      SELECT id, address, label, owner, type, status, last_seen,
             reserved, location, project, notes, created_at, updated_at
      FROM dbo.ip_records 
      WHERE 1=1
    `;
    const params = [];

    if (query) {
      sql += ` AND (address LIKE ? OR label LIKE ? OR owner LIKE ? OR notes LIKE ?)`;
      const searchTerm = `%${query}%`;
      params.push(searchTerm, searchTerm, searchTerm, searchTerm);
    }

    if (filters.status) {
      sql += ` AND status = ?`;
      params.push(filters.status);
    }

    if (filters.type) {
      sql += ` AND type = ?`;
      params.push(filters.type);
    }

    if (filters.reserved !== undefined) {
      sql += ` AND reserved = ?`;
      params.push(filters.reserved);
    }

    sql += ` ORDER BY INET_ATON(address)`;

    const [rows] = await pool.execute(sql, params);
    return rows;
  }
}
