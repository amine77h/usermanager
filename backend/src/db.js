const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const DB_FILE = process.env.DB_FILE || path.join(__dirname, '../data/usermanager.db');
const MIGRATION = path.join(__dirname, '../migrations/init.sql');

// ensure data folder
fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });

const db = new sqlite3.Database(DB_FILE);

// run migration
const initSql = fs.readFileSync(MIGRATION, 'utf8');
db.exec(initSql, (err) => {
  if (err) console.error('DB init error', err);
  else console.log('DB initialized');
});

module.exports = db;
