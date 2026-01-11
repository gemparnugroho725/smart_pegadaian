import React from 'react';

const Footer = () => (
  <footer style={{ marginTop: 48, padding: '32px 0 16px 0', background: 'var(--color-green-primary)', color: '#fff', textAlign: 'center', borderTop: '1.5px solid #1fa46333' }}>
    <div style={{ fontWeight: 600, color: 'var(--color-gold-primary)', fontSize: 18, marginBottom: 8 }}>
      Gold Pawn System &copy; 2026
    </div>
    <div style={{ fontSize: 14, marginBottom: 8 }}>
      Digitalisasi Gadai Emas Syariah berbasis Blockchain
    </div>
    <div style={{ fontSize: 13 }}>
      <a href="#" style={{ color: 'var(--color-cyan-primary)', textDecoration: 'underline', marginRight: 8 }}>Kebijakan Privasi</a>
      <a href="#" style={{ color: 'var(--color-cyan-primary)', textDecoration: 'underline' }}>Kontak</a>
    </div>
  </footer>
);

export default Footer;
