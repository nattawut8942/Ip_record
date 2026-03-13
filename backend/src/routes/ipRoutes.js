import express from 'express';
import { IPService } from '../services/ipService.js';

const router = express.Router();

// GET /api/ip - Get all IP records
router.get('/', async (req, res) => {
  try {
    const { search, status, type, reserved } = req.query;
    
    if (search || status || type || reserved !== undefined) {
      const filters = {};
      if (status) filters.status = status;
      if (type) filters.type = type;
      if (reserved !== undefined) filters.reserved = reserved === 'true';
      
      const results = await IPService.search(search, filters);
      res.json(results);
    } else {
      const ips = await IPService.getAll();
      res.json(ips);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/ip/stats - Get IP statistics
router.get('/stats', async (req, res) => {
  try {
    const stats = await IPService.getStats();
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/ip/:id - Get IP record by ID
router.get('/:id', async (req, res) => {
  try {
    const ip = await IPService.getById(req.params.id);
    if (!ip) {
      return res.status(404).json({ error: 'IP record not found' });
    }
    res.json(ip);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/ip - Create new IP record
router.post('/', async (req, res) => {
  try {
    const ip = await IPService.create(req.body);
    res.status(201).json(ip);
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      res.status(400).json({ error: 'IP address already exists' });
    } else {
      res.status(500).json({ error: error.message });
    }
  }
});

// PUT /api/ip/:id - Update IP record
router.put('/:id', async (req, res) => {
  try {
    const ip = await IPService.update(req.params.id, req.body);
    if (!ip) {
      return res.status(404).json({ error: 'IP record not found' });
    }
    res.json(ip);
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      res.status(400).json({ error: 'IP address already exists' });
    } else {
      res.status(500).json({ error: error.message });
    }
  }
});

// DELETE /api/ip/:id - Delete IP record
router.delete('/:id', async (req, res) => {
  try {
    const success = await IPService.delete(req.params.id);
    if (!success) {
      return res.status(404).json({ error: 'IP record not found' });
    }
    res.json({ message: 'IP record deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PATCH /api/ip/:id/toggle - Toggle IP status
router.patch('/:id/toggle', async (req, res) => {
  try {
    const { status } = req.body;
    if (!['online', 'offline', 'reserved'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }
    
    const ip = await IPService.toggleStatus(req.params.id, status);
    if (!ip) {
      return res.status(404).json({ error: 'IP record not found' });
    }
    res.json(ip);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/ip/bulk-update - Bulk update IP statuses
router.post('/bulk-update', async (req, res) => {
  try {
    const { updates } = req.body;
    if (!Array.isArray(updates)) {
      return res.status(400).json({ error: 'Updates must be an array' });
    }
    
    await IPService.bulkUpdateStatus(updates);
    res.json({ message: 'Bulk update completed' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/ip/initialize-subnet - Initialize subnet with IP records
router.post('/initialize-subnet', async (req, res) => {
  try {
    const { prefix, startIp, endIp } = req.body;
    if (!prefix) {
      return res.status(400).json({ error: 'Network prefix is required' });
    }
    
    await IPService.initializeSubnet(prefix, startIp, endIp);
    res.json({ message: 'Subnet initialized successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
