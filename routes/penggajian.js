const express = require('express');
const router = express.Router();
const db = require('../db');

// GET all penggajian dengan nama karyawan
router.get('/', (req, res) => {
    db.query(`
        SELECT p.*, k.nama 
        FROM penggajians p 
        JOIN karyawans k ON p.karyawan_id = k.id
        ORDER BY p.tanggal DESC
    `, (err, results) => {
        if(err) return res.status(500).json(err);
        res.json(results);
    });
});

// GET penggajian by ID
router.get('/:id', (req, res) => {
    db.query('SELECT * FROM penggajians WHERE id=?', [req.params.id], (err, results) => {
        if(err) return res.status(500).json(err);
        if(results.length === 0) return res.status(404).json({message: "Penggajian tidak ditemukan"});
        res.json(results[0]);
    });
});

// POST create penggajian
router.post('/', (req, res) => {
    const { kode_penggajian, karyawan_id, tanggal, gaji_pokok } = req.body;
    db.query(
        'INSERT INTO penggajians (kode_penggajian,karyawan_id,tanggal,gaji_pokok) VALUES (?,?,?,?)',
        [kode_penggajian, karyawan_id, tanggal, gaji_pokok],
        (err, results) => {
            if(err) return res.status(500).json(err);
            res.json({ message: 'Penggajian dibuat', id: results.insertId });
        }
    );
});

// PUT update penggajian
router.put('/:id', (req, res) => {
    const { kode_penggajian, karyawan_id, tanggal, gaji_pokok } = req.body;
    db.query(
        'UPDATE penggajians SET kode_penggajian=?, karyawan_id=?, tanggal=?, gaji_pokok=? WHERE id=?',
        [kode_penggajian, karyawan_id, tanggal, gaji_pokok, req.params.id],
        (err) => {
            if(err) return res.status(500).json(err);
            res.json({ message: 'Penggajian diperbarui' });
        }
    );
});

// DELETE penggajian
router.delete('/:id', (req, res) => {
    db.query('DELETE FROM penggajians WHERE id=?', [req.params.id], (err) => {
        if(err) return res.status(500).json(err);
        res.json({ message: 'Penggajian dihapus' });
    });
});

module.exports = router;
