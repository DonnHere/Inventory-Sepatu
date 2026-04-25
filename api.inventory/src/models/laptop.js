const { Sequelize } = require('sequelize');
const db = require('../config/database');
const { DataTypes } = Sequelize;

const Laptop = db.define('laptop', {
    id_produk: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nama_produk: DataTypes.STRING,
    deskripsi_produk: DataTypes.TEXT,
    harga: DataTypes.INTEGER,
    stok_barang: DataTypes.INTEGER
}, {
    freezeTableName: true,
    timestamps: true 
});

module.exports = Laptop;