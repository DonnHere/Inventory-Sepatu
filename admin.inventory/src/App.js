import React, { useState, useEffect } from 'react';
import axios from 'axios';
import * as XLSX from 'xlsx'; 

const Home = () => {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ id_produk: null, nama_produk: '', deskripsi_produk: '', stok_barang: '', harga: '' });
  const [searchTerm, setSearchTerm] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  const API_URL = "http://localhost:5000/laptop";

  useEffect(() => { fetchLaptops(); }, []);

  const fetchLaptops = async () => {      //read data 
    try {
      const res = await axios.get(API_URL);
      setItems(res.data);
    } catch (err) { console.error("Gagal mengambil data:", err); }
  };

  const handleSave = async (e) => {       //create&update
    e.preventDefault();

    if (parseInt(form.stok_barang) < 0) {
      alert("Stok tidak boleh negatif!");
      return; 
    }

    if (parseInt(form.harga) < 0) {
      alert("Harga tidak boleh negatif!");
      return; 
    }
    
    try {
      if (isEditing) {
        await axios.patch(`${API_URL}/${form.id_produk}`, form);
      } else {
        await axios.post(API_URL, form);
      }
      setForm({ id_produk: null, nama_produk: '', deskripsi_produk: '', stok_barang: '', harga: '' });
      setIsEditing(false);
      fetchLaptops();
    } catch (err) { 
      alert("Gagal menyimpan data! Pastikan server backend berjalan."); 
    }
  };

  const handleDelete = async (id) => {    //delete
    if (window.confirm("Hapus data laptop ini?")) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchLaptops();
      } catch (err) { console.error("Gagal menghapus:", err); }
    }
  };

  const downloadPDF = () => { window.print(); };      //download pdf

  const downloadExcel = () => {       //download excel
    const ws = XLSX.utils.json_to_sheet(items);
    const wb = { Sheets: { 'data': ws }, SheetNames: ['data'] };
    const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    const data = new Blob([excelBuffer], {type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
    const url = window.URL.createObjectURL(data);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Laporan_Laptop.xlsx';
    link.click();
  };

  const filtered = items.filter(i => 
    i.nama_produk.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ backgroundColor: '#f8fafc', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <style>{`@media print {.no-print { display: none !important; } body { background: white; } .card-style { box-shadow: none !important; border: 1px solid #eee; }}`}</style>
      
      <header className="no-print" style={{ background: 'linear-gradient(135deg, #1e40af, #3b82f6)', color: 'white', padding: '30px 50px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1> Inventory Laptop </h1>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button onClick={downloadPDF} style={btnWhite}>Download PDF</button>
            <button onClick={downloadExcel} style={btnGreen}>Download Excel</button>
          </div>
        </div>
      </header>

      <div style={{ padding: '0 50px', marginTop: '30px', display: 'grid', gridTemplateColumns: '350px 1fr', gap: '30px' }}>
        <aside className="no-print" style={cardStyle}>
          <h3 style={{ marginTop: 0 }}>{isEditing ? '✏️ Edit' : '➕ Tambah'} Laptop</h3>
          <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <input style={inputStyle} placeholder="Nama Laptop" value={form.nama_produk} onChange={e => setForm({...form, nama_produk: e.target.value})} required />
            <textarea style={{...inputStyle, height: '80px'}} placeholder="Deskripsi" value={form.deskripsi_produk} onChange={e => setForm({...form, deskripsi_produk: e.target.value})} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <input style={inputStyle} type="number" placeholder="Stok" value={form.stok_barang} onChange={e => setForm({...form, stok_barang: e.target.value})} required />
              <input style={inputStyle} type="number" placeholder="Harga" value={form.harga} onChange={e => setForm({...form, harga: e.target.value})} required />
            </div>
            <button type="submit" style={isEditing ? btnWarn : btnPrimary}>{isEditing ? 'Update' : 'Simpan'}</button>
            {isEditing && <button onClick={() => {setIsEditing(false); setForm({id_produk:null, nama_produk:'', deskripsi_produk:'', stok_barang:'', harga:''})}} style={{marginTop:'5px', background:'none', border:'none', color:'gray', cursor:'pointer'}}>Batal</button>}
          </form>
        </aside>

        <main className="card-style" style={cardStyle}>
          <input className="no-print" style={{ ...inputStyle, marginBottom: '20px', width: '100%' }} placeholder="🔍 Cari nama laptop..." onChange={e => setSearchTerm(e.target.value)} />
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '2px solid #eee', color: '#64748b' }}>
                <th style={pad}>Produk</th><th style={pad}>Stok</th><th style={pad}>Harga</th><th className="no-print" style={pad}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(item => (
                <tr key={item.id_produk} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={pad}><b>{item.nama_produk}</b><br/><small>{item.deskripsi_produk}</small></td>
                  <td style={pad}>{item.stok_barang}</td>
                  <td style={pad}>Rp {parseInt(item.harga).toLocaleString()}</td>
                  <td className="no-print" style={pad}>
                    <button onClick={() => {setForm(item); setIsEditing(true)}} style={iconBtn}>✏️</button>
                    <button onClick={() => handleDelete(item.id_produk)} style={{...iconBtn, color:'red'}}>🗑️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </main>
      </div>
    </div>
  );
};

const cardStyle = { backgroundColor: '#fff', padding: '25px', borderRadius: '15px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', boxSizing: 'border-box' };
const inputStyle = { padding: '12px', borderRadius: '8px', border: '1px solid #e2e8f0', outline: 'none', width: '100%', boxSizing: 'border-box' };
const btnBase = { padding: '10px 20px', borderRadius: '10px', border: 'none', fontWeight: 'bold', cursor: 'pointer' };
const btnPrimary = { ...btnBase, backgroundColor: '#3b82f6', color: '#fff' };
const btnWarn = { ...btnBase, backgroundColor: '#f59e0b', color: '#fff' };
const btnWhite = { ...btnBase, backgroundColor: '#fff', color: '#1e40af' };
const btnGreen = { ...btnBase, backgroundColor: '#10b981', color: '#fff' };
const iconBtn = { background: 'none', border: '1px solid #eee', borderRadius: '5px', padding: '5px 8px', cursor: 'pointer', marginRight: '5px' };
const pad = { padding: '15px 12px' };

export default Home;