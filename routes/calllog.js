// routes/calllog.js – CRUD API using Mongoose
const express = require('express');
const router  = express.Router();
const CallLog = require('../db/CallLog');

// ── GET /api/calllogs ─────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const { from, to, driver, search, page = 1, limit = 10 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Build filter
    const filter = {};

    if (from && to) {
      filter.call_date = {
        $gte: new Date(from),
        $lte: new Date(to + 'T23:59:59')
      };
    }

    if (driver && driver !== 'all') {
      filter.driver_name = { $regex: `^${driver}$`, $options: 'i' };
    }

    if (search && search.trim()) {
      filter.$or = [
        { vehicle_no:  { $regex: search.trim(), $options: 'i' } },
        { driver_name: { $regex: search.trim(), $options: 'i' } }
      ];
    }

    // Run queries in parallel
    const [total, data, stats, drivers] = await Promise.all([
      CallLog.countDocuments(filter),
      CallLog.find(filter).sort({ call_date: -1 }).skip(skip).limit(parseInt(limit)).lean(),
      // Stats aggregation
      CallLog.aggregate([
        { $match: filter },
        { $group: {
          _id: null,
          total_calls:    { $sum: 1 },
          unique_drivers: { $addToSet: '$driver_name' },
          unique_vehicles:{ $addToSet: '$vehicle_no'  },
          total_remarks:  { $sum: { $cond: [{ $gt: ['$remarks', ''] }, 1, 0] } }
        }},
        { $project: {
          _id: 0,
          total_calls:     1,
          unique_drivers:  { $size: '$unique_drivers'  },
          unique_vehicles: { $size: '$unique_vehicles' },
          total_remarks:   1
        }}
      ]),
      // All driver names for dropdown
      CallLog.distinct('driver_name')
    ]);

    res.json({
      success: true,
      data,
      stats: stats[0] || { total_calls: 0, unique_drivers: 0, unique_vehicles: 0, total_remarks: 0 },
      drivers: drivers.sort(),
      pagination: {
        total,
        page:       parseInt(page),
        limit:      parseInt(limit),
        totalPages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (err) {
    console.error('GET /api/calllogs error:', err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ── POST /api/calllogs ────────────────────────────────────
router.post('/', async (req, res) => {
  try {
    const { vehicle_no, driver_name, created_by, remarks, call_date } = req.body;

    if (!vehicle_no || !driver_name || !created_by || !remarks) {
      return res.status(400).json({ success: false, error: 'All fields are required.' });
    }

    const doc = await CallLog.create({
      vehicle_no: vehicle_no.trim().toUpperCase(),
      driver_name: driver_name.trim(),
      created_by:  created_by.trim(),
      remarks:     remarks.trim(),
      call_date:   call_date ? new Date(call_date) : new Date()
    });

    // Broadcast to all other socket clients
    if (req.io) req.io.emit('calllog:new', doc);

    res.status(201).json({ success: true, data: doc });
  } catch (err) {
    console.error('POST /api/calllogs error:', err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ── PUT /api/calllogs/:id ─────────────────────────────────
router.put('/:id', async (req, res) => {
  try {
    const { vehicle_no, driver_name, created_by, remarks, call_date } = req.body;

    const doc = await CallLog.findByIdAndUpdate(
      req.params.id,
      {
        vehicle_no:  vehicle_no.trim().toUpperCase(),
        driver_name: driver_name.trim(),
        created_by:  created_by.trim(),
        remarks:     remarks.trim(),
        call_date:   call_date ? new Date(call_date) : undefined
      },
      { new: true, runValidators: true }
    );

    if (!doc) return res.status(404).json({ success: false, error: 'Record not found.' });

    if (req.io) req.io.emit('calllog:update', doc);

    res.json({ success: true, data: doc });
  } catch (err) {
    console.error('PUT /api/calllogs error:', err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ── DELETE /api/calllogs/:id ──────────────────────────────
router.delete('/:id', async (req, res) => {
  try {
    const doc = await CallLog.findByIdAndDelete(req.params.id);

    if (!doc) return res.status(404).json({ success: false, error: 'Record not found.' });

    if (req.io) req.io.emit('calllog:delete', { id: req.params.id });

    res.json({ success: true, deletedId: req.params.id });
  } catch (err) {
    console.error('DELETE /api/calllogs error:', err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
