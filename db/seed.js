// db/seed.js – Run once to insert sample data
// Usage: node db/seed.js

require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mongoose = require('mongoose');
const CallLog  = require('./CallLog');

const samples = [
  { vehicle_no: 'TN 37 DE 1234', driver_name: 'Ramesh Kumar',  created_by: 'Arun Kumar', remarks: 'Driver informed about delay due to traffic.',  call_date: new Date('2025-05-24T10:15:00') },
  { vehicle_no: 'TN 37 DF 5678', driver_name: 'Suresh Babu',   created_by: 'Madhan M',   remarks: 'Vehicle reached loading point.',               call_date: new Date('2025-05-24T09:30:00') },
  { vehicle_no: 'TN 37 DG 9101', driver_name: 'Manikandan',    created_by: 'Arun Kumar', remarks: 'Tyre puncture, getting repaired.',             call_date: new Date('2025-05-24T08:45:00') },
  { vehicle_no: 'TN 37 DH 1112', driver_name: 'Senthil Kumar', created_by: 'Madhan M',   remarks: 'Started journey from Chennai.',                call_date: new Date('2025-05-24T07:20:00') },
  { vehicle_no: 'TN 37 DE 1234', driver_name: 'Ramesh Kumar',  created_by: 'Arun Kumar', remarks: 'Reached destination and unloaded.',            call_date: new Date('2025-05-23T18:10:00') },
  { vehicle_no: 'TN 37 DF 5678', driver_name: 'Suresh Babu',   created_by: 'Madhan M',   remarks: 'Waiting at weigh bridge.',                     call_date: new Date('2025-05-23T16:55:00') },
  { vehicle_no: 'TN 37 DG 9101', driver_name: 'Manikandan',    created_by: 'Arun Kumar', remarks: 'Goods picked up successfully.',                call_date: new Date('2025-05-23T15:40:00') },
  { vehicle_no: 'TN 37 DH 1112', driver_name: 'Senthil Kumar', created_by: 'Madhan M',   remarks: 'Engine oil top-up done.',                      call_date: new Date('2025-05-23T14:05:00') },
  { vehicle_no: 'TN 37 DJ 3344', driver_name: 'Vijay',         created_by: 'Arun Kumar', remarks: 'Crossed toll booth at NH44.',                  call_date: new Date('2025-05-23T12:30:00') },
  { vehicle_no: 'TN 37 DK 5566', driver_name: 'Murugan',       created_by: 'Madhan M',   remarks: 'Load secured, ready to depart.',               call_date: new Date('2025-05-22T11:20:00') },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');
    await CallLog.deleteMany({});
    await CallLog.insertMany(samples);
    console.log(`✅ Inserted ${samples.length} sample records`);
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err.message);
    process.exit(1);
  }
}

seed();
