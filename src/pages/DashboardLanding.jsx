import React from 'react';
import PriceChart from '../components/PriceChart';
import NewsSection from '../components/NewsSection';
import Layout from '../components/Layout';
import { Link } from 'react-router-dom';
import { Shield, TrendingUp, Lock, Clock } from 'lucide-react';

const DashboardLanding = () => {
  return (
    <Layout>
      {/* Hero Section with Gradient */}
      <div style={{
        width: '100%',
        background: 'linear-gradient(135deg, #009A44 0%, #007A35 50%, #005E28 100%)',
        padding: '80px 20px',
        textAlign: 'center',
        position: 'relative',
        color: '#FFFFFF',
        boxShadow: '0 4px 20px rgba(0, 154, 68, 0.3)'
      }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <h1 style={{ 
            fontSize: '3rem', 
            fontWeight: 800, 
            marginBottom: 16, 
            letterSpacing: '-1px',
            textShadow: '2px 2px 4px rgba(0,0,0,0.2)'
          }}>
            Selamat Datang di Gold Pawn System
          </h1>
          <p style={{ 
            fontSize: '1.35rem', 
            marginBottom: 32,
            lineHeight: 1.6,
            opacity: 0.95
          }}>
            Platform gadai emas digital syariah yang aman, transparan, dan modern.<br />
            Dipercaya oleh ribuan pengguna di seluruh Indonesia.
          </p>
          <Link to="/login">
            <button 
              className="btn btn-primary" 
              style={{ 
                fontSize: 18, 
                padding: '1rem 3rem', 
                marginBottom: 16,
                background: '#FFFFFF',
                color: '#009A44',
                fontWeight: 700,
                boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
              onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
            >
              Mulai Sekarang - Gratis
            </button>
          </Link>
        </div>
      </div>

      {/* Stats Section */}
      <div style={{ 
        background: '#F0F9F4', 
        padding: '40px 20px',
        borderBottom: '1px solid #E8E8E8'
      }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '24px', justifyContent: 'space-around' }}>
          <div style={{ textAlign: 'center', flex: '1 1 200px' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#009A44', marginBottom: 8 }}>10,000+</div>
            <div style={{ color: '#6B6B6B', fontWeight: 600 }}>Pengguna Aktif</div>
          </div>
          <div style={{ textAlign: 'center', flex: '1 1 200px' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#009A44', marginBottom: 8 }}>Rp 50M+</div>
            <div style={{ color: '#6B6B6B', fontWeight: 600 }}>Total Transaksi</div>
          </div>
          <div style={{ textAlign: 'center', flex: '1 1 200px' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#009A44', marginBottom: 8 }}>99.9%</div>
            <div style={{ color: '#6B6B6B', fontWeight: 600 }}>Kepuasan Pelanggan</div>
          </div>
          <div style={{ textAlign: 'center', flex: '1 1 200px' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#009A44', marginBottom: 8 }}>24/7</div>
            <div style={{ color: '#6B6B6B', fontWeight: 600 }}>Layanan Support</div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div style={{ padding: '60px 20px', background: '#FFFFFF' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: '2.25rem', fontWeight: 800, color: '#009A44', marginBottom: 16 }}>
            Mengapa Memilih Kami?
          </h2>
          <p style={{ textAlign: 'center', fontSize: '1.1rem', color: '#6B6B6B', marginBottom: 48, maxWidth: '700px', margin: '0 auto 48px' }}>
            Kami menyediakan solusi gadai emas digital yang mudah, aman, dan sesuai syariah
          </p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 32 }}>
            <div style={{ 
              background: '#F0F9F4', 
              borderRadius: 16, 
              padding: 32, 
              boxShadow: '0 4px 20px rgba(0, 154, 68, 0.08)',
              border: '2px solid #E8E8E8',
              transition: 'all 0.3s ease'
            }}>
              <div style={{ 
                width: 56, 
                height: 56, 
                borderRadius: '50%', 
                background: '#009A44', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                marginBottom: 16
              }}>
                <Shield color="#FFFFFF" size={28} />
              </div>
              <h3 style={{ color: '#009A44', fontWeight: 700, fontSize: '1.25rem', marginBottom: 12 }}>Aman & Terpercaya</h3>
              <p style={{ color: '#6B6B6B', lineHeight: 1.6 }}>
                Sistem keamanan berlapis dengan enkripsi tingkat bank dan blockchain technology untuk melindungi aset Anda.
              </p>
            </div>

            <div style={{ 
              background: '#F0F9F4', 
              borderRadius: 16, 
              padding: 32, 
              boxShadow: '0 4px 20px rgba(0, 154, 68, 0.08)',
              border: '2px solid #E8E8E8',
              transition: 'all 0.3s ease'
            }}>
              <div style={{ 
                width: 56, 
                height: 56, 
                borderRadius: '50%', 
                background: '#009A44', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                marginBottom: 16
              }}>
                <TrendingUp color="#FFFFFF" size={28} />
              </div>
              <h3 style={{ color: '#009A44', fontWeight: 700, fontSize: '1.25rem', marginBottom: 12 }}>Harga Transparan</h3>
              <p style={{ color: '#6B6B6B', lineHeight: 1.6 }}>
                Harga emas real-time yang selalu update setiap saat, tidak ada biaya tersembunyi atau markup berlebihan.
              </p>
            </div>

            <div style={{ 
              background: '#F0F9F4', 
              borderRadius: 16, 
              padding: 32, 
              boxShadow: '0 4px 20px rgba(0, 154, 68, 0.08)',
              border: '2px solid #E8E8E8',
              transition: 'all 0.3s ease'
            }}>
              <div style={{ 
                width: 56, 
                height: 56, 
                borderRadius: '50%', 
                background: '#009A44', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                marginBottom: 16
              }}>
                <Lock color="#FFFFFF" size={28} />
              </div>
              <h3 style={{ color: '#009A44', fontWeight: 700, fontSize: '1.25rem', marginBottom: 12 }}>Sesuai Syariah</h3>
              <p style={{ color: '#6B6B6B', lineHeight: 1.6 }}>
                Sistem gadai tanpa riba yang telah tersertifikasi DSN-MUI, memberikan ketenangan dalam bertransaksi.
              </p>
            </div>

            <div style={{ 
              background: '#F0F9F4', 
              borderRadius: 16, 
              padding: 32, 
              boxShadow: '0 4px 20px rgba(0, 154, 68, 0.08)',
              border: '2px solid #E8E8E8',
              transition: 'all 0.3s ease'
            }}>
              <div style={{ 
                width: 56, 
                height: 56, 
                borderRadius: '50%', 
                background: '#009A44', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                marginBottom: 16
              }}>
                <Clock color="#FFFFFF" size={28} />
              </div>
              <h3 style={{ color: '#009A44', fontWeight: 700, fontSize: '1.25rem', marginBottom: 12 }}>Proses Cepat</h3>
              <p style={{ color: '#6B6B6B', lineHeight: 1.6 }}>
                Proses approval hanya dalam hitungan menit dengan verifikasi digital yang mudah dan praktis.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonial Section */}
      <div style={{ background: '#F0F9F4', padding: '60px 20px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: '2.25rem', fontWeight: 800, color: '#009A44', marginBottom: 48 }}>
            Apa Kata Mereka?
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 32 }}>
            <div style={{ 
              background: '#FFFFFF', 
              borderRadius: 16, 
              padding: 32, 
              boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
              border: '1px solid #E8E8E8'
            }}>
              <p style={{ color: '#6B6B6B', fontStyle: 'italic', marginBottom: 16, fontSize: '1.05rem', lineHeight: 1.7 }}>
                "Sangat mudah, transparan, dan sesuai syariah. Saya merasa aman menitipkan emas di sini. Prosesnya cepat dan pelayanannya ramah!"
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#009A44', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFFFFF', fontWeight: 700 }}>IS</div>
                <div>
                  <div style={{ color: '#009A44', fontWeight: 700 }}>Ibu Sari</div>
                  <div style={{ color: '#6B6B6B', fontSize: '0.9rem' }}>Jakarta</div>
                </div>
              </div>
            </div>

            <div style={{ 
              background: '#FFFFFF', 
              borderRadius: 16, 
              padding: 32, 
              boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
              border: '1px solid #E8E8E8'
            }}>
              <p style={{ color: '#6B6B6B', fontStyle: 'italic', marginBottom: 16, fontSize: '1.05rem', lineHeight: 1.7 }}>
                "Aplikasi yang sangat membantu untuk urusan gadai emas. Harga transparan dan tidak ada biaya tersembunyi. Recommended!"
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#009A44', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFFFFF', fontWeight: 700 }}>BA</div>
                <div>
                  <div style={{ color: '#009A44', fontWeight: 700 }}>Bapak Ahmad</div>
                  <div style={{ color: '#6B6B6B', fontSize: '0.9rem' }}>Bandung</div>
                </div>
              </div>
            </div>

            <div style={{ 
              background: '#FFFFFF', 
              borderRadius: 16, 
              padding: 32, 
              boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
              border: '1px solid #E8E8E8'
            }}>
              <p style={{ color: '#6B6B6B', fontStyle: 'italic', marginBottom: 16, fontSize: '1.05rem', lineHeight: 1.7 }}>
                "Pelayanan terbaik! Proses cepat dan aman. Saya sudah beberapa kali menggunakan layanan ini dan selalu puas."
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#009A44', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFFFFF', fontWeight: 700 }}>IL</div>
                <div>
                  <div style={{ color: '#009A44', fontWeight: 700 }}>Ibu Laila</div>
                  <div style={{ color: '#6B6B6B', fontSize: '0.9rem' }}>Surabaya</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Price Chart Section */}
      <div style={{ padding: '60px 20px', background: '#FFFFFF' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: '2.25rem', fontWeight: 800, color: '#009A44', marginBottom: 16 }}>
            Harga Emas Real-Time
          </h2>
          <p style={{ textAlign: 'center', fontSize: '1.1rem', color: '#6B6B6B', marginBottom: 40 }}>
            Pantau pergerakan harga emas secara langsung
          </p>
          <PriceChart />
        </div>
      </div>

      {/* News Section */}
      <div style={{ padding: '60px 20px', background: '#F0F9F4' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: '2.25rem', fontWeight: 800, color: '#009A44', marginBottom: 40 }}>
            Berita & Informasi Terkini
          </h2>
          <NewsSection />
        </div>
      </div>

      {/* CTA Section */}
      <div style={{
        background: 'linear-gradient(135deg, #009A44 0%, #007A35 100%)',
        padding: '60px 20px',
        textAlign: 'center',
        color: '#FFFFFF'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: 16 }}>
            Siap Memulai Perjalanan Anda?
          </h2>
          <p style={{ fontSize: '1.2rem', marginBottom: 32, opacity: 0.95 }}>
            Bergabunglah dengan ribuan pengguna yang telah mempercayai layanan kami
          </p>
          <Link to="/login">
            <button 
              style={{ 
                fontSize: 18, 
                padding: '1rem 3rem',
                background: '#FFFFFF',
                color: '#009A44',
                fontWeight: 700,
                boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
              onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
            >
              Daftar Sekarang - Gratis!
            </button>
          </Link>
        </div>
      </div>
    </Layout>
  );
};

export default DashboardLanding;
