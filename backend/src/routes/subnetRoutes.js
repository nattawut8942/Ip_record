import express from 'express';
import { SubnetService } from '../services/subnetService.js';

const router = express.Router();

// GET /api/subnets - Get all subnets
router.get('/', async (req, res) => {
  try {
    const subnets = await SubnetService.getAll();
    
    // Add IP count for each subnet
    const subnetsWithCounts = await Promise.all(
      subnets.map(async (subnet) => {
        const ipCount = await SubnetService.getIPCount(subnet.id);
        return { ...subnet, ipCount };
      })
    );
    
    res.json(subnetsWithCounts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/subnets/:id - Get subnet by ID
router.get('/:id', async (req, res) => {
  try {
    const subnet = await SubnetService.getById(req.params.id);
    if (!subnet) {
      return res.status(404).json({ error: 'Subnet not found' });
    }
    
    const ipCount = await SubnetService.getIPCount(req.params.id);
    res.json({ ...subnet, ipCount });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/subnets - Create new subnet
router.post('/', async (req, res) => {
  try {
    const subnet = await SubnetService.create(req.body);
    res.status(201).json(subnet);
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      res.status(400).json({ error: 'Subnet already exists' });
    } else {
      res.status(500).json({ error: error.message });
    }
  }
});

// PUT /api/subnets/:id - Update subnet
router.put('/:id', async (req, res) => {
  try {
    const subnet = await SubnetService.update(req.params.id, req.body);
    if (!subnet) {
      return res.status(404).json({ error: 'Subnet not found' });
    }
    res.json(subnet);
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      res.status(400).json({ error: 'Subnet already exists' });
    } else {
      res.status(500).json({ error: error.message });
    }
  }
});

// DELETE /api/subnets/:id - Delete subnet
router.delete('/:id', async (req, res) => {
  try {
    const success = await SubnetService.delete(req.params.id);
    if (!success) {
      return res.status(404).json({ error: 'Subnet not found' });
    }
    res.json({ message: 'Subnet deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/subnets/:id/initialize - Initialize subnet with IP records
router.post('/:id/initialize', async (req, res) => {
  try {
    const { startIp, endIp } = req.body;
    await SubnetService.initializeWithIPs(req.params.id, startIp, endIp);
    res.json({ message: 'Subnet initialized with IP records successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
