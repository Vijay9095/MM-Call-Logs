// db/CallLog.js – Mongoose Model
const mongoose = require('mongoose');

const callLogSchema = new mongoose.Schema(
  {
    vehicle_no:  { type: String, required: true, trim: true, uppercase: true },
    driver_name: { type: String, required: true, trim: true },
    created_by:  { type: String, required: true, trim: true },
    remarks:     { type: String, required: true, trim: true },
    call_date:   { type: Date,   required: true, default: Date.now }
  },
  { timestamps: true }
);

// Indexes for faster filtering/search
callLogSchema.index({ vehicle_no: 1 });
callLogSchema.index({ driver_name: 1 });
callLogSchema.index({ call_date: -1 });

module.exports = mongoose.model('CallLog', callLogSchema);
