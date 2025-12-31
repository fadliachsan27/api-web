// db.js
const mysql = require('mysql2');

const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '', // sesuaikan
    database: 'sekp'
});

module.exports = db;
