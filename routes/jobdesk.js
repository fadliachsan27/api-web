const express = require('express');
const router = express.Router();
const db = require('../db');

// GET all jobdesk dengan nama karyawan
router.get('/', (req, res) => {
    db.query(`
        SELECT j.*, k.nama 
        FROM jobdesks j 
        JOIN karyawans k ON j.karyawan_id = k.id
    `, (err, results) => {
        if(err) return res.status(500).json(err);
        res.json(results);
    });
});

// GET jobdesk by ID
router.get('/:id', (req, res) => {
    db.query('SELECT * FROM jobdesks WHERE id=?', [req.params.id], (err, results) => {
        if(err) return res.status(500).json(err);
        if(results.length === 0) return res.status(404).json({message: "Jobdesk tidak ditemukan"});
        res.json(results[0]);
    });
});

// POST create jobdesk
router.post('/', (req, res) => {
    const { nama_jobdesk, tugas_utama, karyawan_id } = req.body;
    db.query(
        'INSERT INTO jobdesks (nama_jobdesk,tugas_utama,karyawan_id) VALUES (?,?,?)',
        [nama_jobdesk, tugas_utama, karyawan_id],
        (err, results) => {
            if(err) return res.status(500).json(err);
            res.json({ message: 'Jobdesk dibuat', id: results.insertId });
        }
    );
});

// PUT update jobdesk
router.put('/:id', (req, res) => {
    const { nama_jobdesk, tugas_utama, karyawan_id } = req.body;
    db.query(
        'UPDATE jobdesks SET nama_jobdesk=?, tugas_utama=?, karyawan_id=? WHERE id=?',
        [nama_jobdesk, tugas_utama, karyawan_id, req.params.id],
        (err) => {
            if(err) return res.status(500).json(err);
            res.json({ message: 'Jobdesk diperbarui' });
        }
    );
});

// DELETE jobdesk
router.delete('/:id', (req, res) => {
    db.query('DELETE FROM jobdesks WHERE id=?', [req.params.id], (err) => {
        if(err) return res.status(500).json(err);
        res.json({ message: 'Jobdesk dihapus' });
    });
});

module.exports = router;
