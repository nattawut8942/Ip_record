import pool from '../config/database.js';

export class SubnetService {
  // Get all subnets
  static async getAll() {
    const [rows] = await pool.execute(`
      SELECT id, network_address, name, description, gateway, dns_server, 
             vlan_id, is_active, created_at, updated_at
      FROM dbo.subnets 
      ORDER BY network_address
    `);
    return rows;
  }

  // Get subnet by ID
  static async getById(id) {
    const [rows] = await pool.execute(`
      SELECT id, network_address, name, description, gateway, dns_server,
             vlan_id, is_active, created_at, updated_at
      FROM dbo.subnets 
      WHERE id = ?
    `, [id]);
    return rows[0] || null;
  }

  // Create new subnet
  static async create(data) {
    const { network_address, name, description, gateway, dns_server, vlan_id, is_active } = data;
    const [result] = await pool.execute(`
      INSERT INTO dbo.subnets 
      (network_address, name, description, gateway, dns_server, vlan_id, is_active)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `, [network_address, name, description, gateway, dns_server, vlan_id || 0, is_active !== false]);
    
    return this.getById(result.insertId);
  }

  // Update subnet
  static async update(id, data) {
    const { network_address, name, description, gateway, dns_server, vlan_id, is_active } = data;
    await pool.execute(`
      UPDATE dbo.subnets 
      SET network_address = ?, name = ?, description = ?, gateway = ?, 
          dns_server = ?, vlan_id = ?, is_active = ?
      WHERE id = ?
    `, [network_address, name, description, gateway, dns_server, vlan_id || 0, is_active !== false, id]);
    
    return this.getById(id);
  }

  // Delete subnet
  static async delete(id) {
    const [result] = await pool.execute('DELETE FROM dbo.subnets WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }

  // Get IP count for subnet
  static async getIPCount(subnetId) {
    const subnet = await this.getById(subnetId);
    if (!subnet) return 0;

    const network = subnet.network_address.split('/')[0];
    const prefix = network.split('.').slice(0, 3).join('.');

    const [rows] = await pool.execute(`
      SELECT COUNT(*) as count
      FROM dbo.ip_records 
      WHERE address LIKE ?
    `, [`${prefix}.%`]);

    return rows[0].count;
  }

  // Initialize subnet with IP records
  static async initializeWithIPs(subnetId, startIp = 1, endIp = 254) {
    const subnet = await this.getById(subnetId);
    if (!subnet) throw new Error('Subnet not found');

    const network = subnet.network_address.split('/')[0];
    const prefix = network.split('.').slice(0, 3).join('.');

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
}
