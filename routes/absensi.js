const express = require('express');
const router = express.Router();
const db = require('../db');

// GET all absensi dengan nama karyawan
router.get('/', (req, res) => {
    db.query(`
        SELECT a.*, k.nama 
        FROM absensis a 
        JOIN karyawans k ON a.karyawan_id = k.id
        ORDER BY a.tanggal DESC
    `, (err, results) => {
        if(err) return res.status(500).json(err);
        res.json(results);
    });
});

// GET absensi by ID
router.get('/:id', (req, res) => {
    db.query('SELECT * FROM absensis WHERE id=?', [req.params.id], (err, results) => {
        if(err) return res.status(500).json(err);
        if(results.length === 0) return res.status(404).json({message: "Absensi tidak ditemukan"});
        res.json(results[0]);
    });
});

// POST create absensi
router.post('/', (req, res) => {
    const { karyawan_id, tanggal, jam_masuk, jam_keluar, status } = req.body;
    db.query(
        'INSERT INTO absensis (karyawan_id, tanggal, jam_masuk, jam_keluar, status) VALUES (?,?,?,?,?)',
        [karyawan_id, tanggal, jam_masuk, jam_keluar, status],
        (err, results) => {
            if(err) return res.status(500).json(err);
            res.json({ message: 'Absensi dibuat', id: results.insertId });
        }
    );
});

// PUT update absensi
router.put('/:id', (req, res) => {
    const { karyawan_id, tanggal, jam_masuk, jam_keluar, status } = req.body;
    db.query(
        'UPDATE absensis SET karyawan_id=?,tanggal=?,jam_masuk=?,jam_keluar=?,status=? WHERE id=?',
        [karyawan_id, tanggal, jam_masuk, jam_keluar, status, req.params.id],
        (err) => {
            if(err) return res.status(500).json(err);
            res.json({ message: 'Absensi diperbarui' });
        }
    );
});

// DELETE absensi
router.delete('/:id', (req, res) => {
    db.query('DELETE FROM absensis WHERE id=?', [req.params.id], (err) => {
        if(err) return res.status(500).json(err);
        res.json({ message: 'Absensi dihapus' });
    });
});

module.exports = router;
