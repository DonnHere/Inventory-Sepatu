const Laptop = require('../models/laptop');

const getAllLaptops = async (req, res) => {
    try {
        const laptops = await Laptop.findAll();
        res.json(laptops);
    } catch (error) {
        res.status(500).json({ message: "Gagal mengambil data", error: error.message });
    }
};

const createLaptop = async (req, res) => {
    const { nama_produk, deskripsi_produk, harga, stok_barang } = req.body;
    
    // Percabangan untuk Validasi Input
    if (!nama_produk || !harga) {
        return res.status(400).json({ message: "Nama dan harga wajib diisi!" });
    }

    try {
        const newLaptop = await Laptop.create({ nama_produk, deskripsi_produk, harga, stok_barang });
        res.status(201).json({ message: "Laptop berhasil ditambahkan", data: newLaptop });
    } catch (error) {
        res.status(400).json({ message: "Gagal menyimpan ke database" });
    }
};

//   Delete Data
const deleteLaptop = async (req, res) => {
    try {
        // Menghapus berdasarkan id_produk 
        await Laptop.destroy({ where: { id_produk: req.params.id } });
        res.json({ message: "Laptop berhasil dihapus" });
    } catch (error) {
        res.status(500).json({ message: "Gagal menghapus data" });
    }
};

module.exports = { getAllLaptops, createLaptop, deleteLaptop };