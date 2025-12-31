const express = require('express');
const router = express.Router();
const db = require('../db');

// GET all karyawan
router.get('/', (req, res) => {
    db.query('SELECT * FROM karyawans', (err, results) => {
        if(err) return res.status(500).json(err);
        res.json(results);
    });
});

// GET karyawan by ID
router.get('/:id', (req, res) => {
    db.query('SELECT * FROM karyawans WHERE id = ?', [req.params.id], (err, results) => {
        if(err) return res.status(500).json(err);
        if(results.length === 0) return res.status(404).json({message: "Karyawan tidak ditemukan"});
        res.json(results[0]);
    });
});

// POST create karyawan
router.post('/', (req, res) => {
    const { nama, email, telepon, role, status, password } = req.body;
    db.query(
        'INSERT INTO karyawans (nama,email,telepon,role,status,password) VALUES (?,?,?,?,?,?)',
        [nama,email,telepon,role,status,password],
        (err, results) => {
            if(err) return res.status(500).json(err);
            res.json({ message: 'Karyawan dibuat', id: results.insertId });
        }
    );
});

// PUT update karyawan
router.put('/:id', (req, res) => {
    const { nama, email, telepon, role, status, password } = req.body;
    db.query(
        'UPDATE karyawans SET nama=?,email=?,telepon=?,role=?,status=?,password=? WHERE id=?',
        [nama,email,telepon,role,status,password, req.params.id],
        (err) => {
            if(err) return res.status(500).json(err);
            res.json({ message: 'Karyawan diperbarui' });
        }
    );
});

// DELETE karyawan
router.delete('/:id', (req, res) => {
    db.query('DELETE FROM karyawans WHERE id=?', [req.params.id], (err) => {
        if(err) return res.status(500).json(err);
        res.json({ message: 'Karyawan dihapus' });
    });
});

module.exports = router;
