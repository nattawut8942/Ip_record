# IP Reservation System Database Setup

## Database Structure

This system uses MySQL/MariaDB with the following main tables:

### Tables

1. **ip_records** - Main table for IP address records
   - Stores IP addresses, labels, owners, types, status, etc.
   - Supports online/offline/reserved status tracking
   - Includes location, project, and notes fields

2. **subnets** - Network subnet management
   - Network address, name, description
   - Gateway, DNS server, VLAN configuration
   - Active/inactive status

3. **scan_history** - Scan operation logs
   - Tracks network scans and their results
   - Records scan type, duration, and statistics

4. **activity_log** - User activity tracking
   - Logs all CRUD operations
   - Stores old/new values for audit trail

5. **settings** - System configuration
   - Application settings and preferences
   - Public/private setting distinction

## Setup Instructions

### 1. Install MySQL/MariaDB
```bash
# Ubuntu/Debian
sudo apt-get install mysql-server

# CentOS/RHEL
sudo yum install mysql-server

# macOS
brew install mysql

# Windows
# Download from https://dev.mysql.com/downloads/mysql/
```

### 2. Create Database
```bash
mysql -u root -p < database/setup.sql
```

### 3. Update Configuration
Edit `backend/.env` with your database credentials:
```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_actual_password
DB_NAME=ip_reservation
PORT=5000
```

### 4. Start Backend Server
```bash
cd backend
npm install
node src/index.js
```

## SQL Commands Reference

### Manual Database Creation
```sql
CREATE DATABASE ip_reservation CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE ip_reservation;
SOURCE database/schema.sql;
```

### Common Operations

#### Add IP Record
```sql
INSERT INTO ip_records (address, label, owner, type, status, reserved) 
VALUES ('192.168.1.100', 'Server-01', 'IT Department', 'Server', 'online', TRUE);
```

#### Update IP Status
```sql
UPDATE ip_records SET status = 'offline', last_seen = UNIX_TIMESTAMP() 
WHERE address = '192.168.1.100';
```

#### Get Statistics
```sql
SELECT 
  COUNT(*) as total,
  SUM(CASE WHEN status = 'online' THEN 1 ELSE 0 END) as online,
  SUM(CASE WHEN status = 'offline' THEN 1 ELSE 0 END) as offline,
  SUM(CASE WHEN reserved = TRUE THEN 1 ELSE 0 END) as reserved
FROM ip_records;
```

#### Search IP Records
```sql
SELECT * FROM ip_records 
WHERE address LIKE '192.168.1.%' 
  AND status = 'online'
ORDER BY INET_ATON(address);
```

## API Endpoints

### IP Records
- `GET /api/ip` - Get all IP records
- `GET /api/ip/stats` - Get IP statistics
- `GET /api/ip/:id` - Get specific IP record
- `POST /api/ip` - Create new IP record
- `PUT /api/ip/:id` - Update IP record
- `DELETE /api/ip/:id` - Delete IP record
- `PATCH /api/ip/:id/toggle` - Toggle IP status
- `POST /api/ip/bulk-update` - Bulk update statuses
- `POST /api/ip/initialize-subnet` - Initialize subnet with IPs

### Subnets
- `GET /api/subnets` - Get all subnets
- `GET /api/subnets/:id` - Get specific subnet
- `POST /api/subnets` - Create new subnet
- `PUT /api/subnets/:id` - Update subnet
- `DELETE /api/subnets/:id` - Delete subnet
- `POST /api/subnets/:id/initialize` - Initialize subnet with IPs

## Database Indexes

The schema includes optimized indexes for:
- IP address lookups (INET_ATON for proper ordering)
- Status filtering
- Owner and type searches
- Timestamp queries for recent activity

## Backup and Maintenance

### Regular Backup
```bash
mysqldump -u root -p ip_reservation > backup_$(date +%Y%m%d).sql
```

### Restore from Backup
```bash
mysql -u root -p ip_reservation < backup_20231201.sql
```

### Cleanup Old Records
```sql
-- Delete offline records older than 90 days
DELETE FROM ip_records 
WHERE status = 'offline' 
  AND last_seen < UNIX_TIMESTAMP() - (90 * 24 * 60 * 60);
```
