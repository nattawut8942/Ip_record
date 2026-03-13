-- IP Reservation System Database Schema for MySQL
-- This version creates tables without dbo. prefix (MySQL compatible)
-- The backend services will reference them as dbo.table for compatibility

-- Main IP records table
CREATE TABLE ip_records (
    id INT AUTO_INCREMENT PRIMARY KEY,
    address VARCHAR(15) NOT NULL UNIQUE, -- e.g., "192.168.1.100"
    label VARCHAR(100) NOT NULL DEFAULT '', -- e.g., "Node 1", "Server-01"
    owner VARCHAR(100) NOT NULL DEFAULT '', -- Owner name
    type ENUM('Computer', 'Server', 'Router', 'Switch', 'Printer', 'Phone', 'IoT', 'Other') NOT NULL DEFAULT 'Computer',
    status ENUM('online', 'offline', 'reserved') NOT NULL DEFAULT 'offline',
    last_seen BIGINT NOT NULL DEFAULT 0, -- Unix timestamp
    reserved BOOLEAN NOT NULL DEFAULT FALSE,
    location VARCHAR(200) NOT NULL DEFAULT '',
    project VARCHAR(100) NOT NULL DEFAULT '',
    notes TEXT NOT NULL DEFAULT '',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_address (address),
    INDEX idx_status (status),
    INDEX idx_owner (owner),
    INDEX idx_type (type),
    INDEX idx_reserved (reserved),
    INDEX idx_last_seen (last_seen)
);

-- Subnet management table
CREATE TABLE subnets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    network_address VARCHAR(18) NOT NULL UNIQUE, -- e.g., "192.168.1.0/24"
    name VARCHAR(100) NOT NULL DEFAULT '',
    description TEXT NOT NULL DEFAULT '',
    gateway VARCHAR(15) NOT NULL DEFAULT '',
    dns_server VARCHAR(15) NOT NULL DEFAULT '',
    vlan_id INT NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_network (network_address),
    INDEX idx_active (is_active)
);

-- Scan history table
CREATE TABLE scan_history (
    id INT AUTO_INCREMENT PRIMARY KEY,
    subnet_id INT NOT NULL,
    scan_type ENUM('ping', 'port', 'comprehensive') NOT NULL DEFAULT 'ping',
    start_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    end_time TIMESTAMP NULL,
    status ENUM('running', 'completed', 'failed') NOT NULL DEFAULT 'running',
    total_ips INT NOT NULL DEFAULT 0,
    online_ips INT NOT NULL DEFAULT 0,
    offline_ips INT NOT NULL DEFAULT 0,
    error_message TEXT NOT NULL DEFAULT '',
    
    FOREIGN KEY (subnet_id) REFERENCES subnets(id) ON DELETE CASCADE,
    INDEX idx_subnet (subnet_id),
    INDEX idx_status (status),
    INDEX idx_start_time (start_time)
);

-- User activity log table
CREATE TABLE activity_log (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(100) NOT NULL DEFAULT 'anonymous',
    action ENUM('create', 'update', 'delete', 'toggle_status', 'scan', 'reserve', 'unreserve') NOT NULL,
    target_type ENUM('ip_record', 'subnet') NOT NULL,
    target_id INT NOT NULL,
    target_address VARCHAR(15) NOT NULL DEFAULT '',
    old_values JSON NULL,
    new_values JSON NULL,
    ip_address VARCHAR(45) NOT NULL DEFAULT '', -- Client IP
    user_agent TEXT NOT NULL DEFAULT '',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_user (user_id),
    INDEX idx_action (action),
    INDEX idx_target (target_type, target_id),
    INDEX idx_created (created_at)
);

-- System settings table
CREATE TABLE settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    key_name VARCHAR(100) NOT NULL UNIQUE,
    value TEXT NOT NULL DEFAULT '',
    description TEXT NOT NULL DEFAULT '',
    is_public BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_key (key_name),
    INDEX idx_public (is_public)
);

-- Insert default settings
INSERT INTO settings (key_name, value, description, is_public) VALUES
('app_name', 'IP Reservation System', 'Application name', TRUE),
('default_scan_interval', '300', 'Default scan interval in seconds', FALSE),
('max_scan_concurrent', '50', 'Maximum concurrent scans', FALSE),
('auto_cleanup_days', '90', 'Auto cleanup offline records after days', FALSE),
('default_gateway', '192.168.1.1', 'Default gateway for new subnets', TRUE),
('default_dns', '8.8.8.8', 'Default DNS server', TRUE);

-- Insert sample subnet
INSERT INTO subnets (network_address, name, description, gateway, dns_server, vlan_id) VALUES
('192.168.1.0/24', 'Main Office Network', 'Primary office network', '192.168.1.1', '8.8.8.8', 1);
