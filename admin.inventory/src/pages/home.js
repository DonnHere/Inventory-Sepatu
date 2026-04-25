import React from 'react';

const Home = () => {
  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Selamat Datang di Sistem Inventaris Sepatu</h1>
      <p>Ini adalah tampilan Frontend awal tanpa Database.</p>
      <button style={{ padding: '10px 20px', cursor: 'pointer' }}>
        Lihat Stok Sepatu
      </button>
    </div>
  );
};

export default Home;