const express = require('express');
const cors = require('cors');
const db = require('./config/database');
const Laptop = require('./models/laptop');

const app = express();
app.use(cors());
app.use(express.json());

// READ: Ambil semua data laptop
app.get('/laptop', async (req, res) => {
    try {
        const response = await Laptop.findAll();
        res.json(response);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// CREATE: Tambah laptop baru
app.post('/laptop', async (req, res) => {
    try {
        await Laptop.create(req.body);
        res.status(201).json({ message: "Laptop Berhasil Ditambahkan" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// UPDATE: Berdasarkan id_produk
app.patch('/laptop/:id', async (req, res) => {
    try {
        await Laptop.update(req.body, { 
            where: { id_produk: req.params.id } 
        });
        res.json({ message: "Laptop Berhasil Diperbarui" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE: Berdasarkan id_produk
app.delete('/laptop/:id', async (req, res) => {
    try {
        await Laptop.destroy({ 
            where: { id_produk: req.params.id } 
        });
        res.json({ message: "Laptop Berhasil Dihapus" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.listen(5000, async () => {
    try {
        await db.authenticate();
        console.log('Database Terhubung...');
        await db.sync(); 
        console.log('Server jalan di http://localhost:5000');
    } catch (error) {
        console.error('Gagal koneksi:', error);
    }
});