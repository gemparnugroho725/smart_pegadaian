import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shield, Home, Briefcase, FileText, User, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import logo from '../assets/logo_pegadaian.png';

const Layout = ({ children, role = 'guest' }) => {
    const location = useLocation();

    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: '#ffffff' }}>

            {/* Professional Navbar */}
            <header style={{
                width: '100%',
                background: '#FFFFFF',
                borderBottom: '2px solid #009A44',
                padding: '1rem 0',
                position: 'sticky',
                top: 0,
                zIndex: 1000,
                boxShadow: '0 2px 12px rgba(0, 154, 68, 0.1)'
            }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <img src={logo} alt="Pegadaian Logo" style={{ height: '50px' }} />
                        <div>
                            <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#009A44', margin: 0 }}>Pegadaian</h1>
                            <p style={{ fontSize: '0.8rem', color: '#6B6B6B', margin: 0 }}>Gold Pawn System</p>
                        </div>
                    </div>
                    <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                        <Link to="/" style={{ color: '#009A44', textDecoration: 'none', fontWeight: '600', fontSize: '1rem', transition: 'color 0.2s' }}>Beranda</Link>
                        <Link to="/layanan" style={{ color: '#6B6B6B', textDecoration: 'none', fontWeight: '600', fontSize: '1rem', transition: 'color 0.2s' }}>Layanan</Link>
                        <Link to="/tentang" style={{ color: '#6B6B6B', textDecoration: 'none', fontWeight: '600', fontSize: '1rem', transition: 'color 0.2s' }}>Tentang Kami</Link>
                        <Link to="/kontak" style={{ color: '#6B6B6B', textDecoration: 'none', fontWeight: '600', fontSize: '1rem', transition: 'color 0.2s' }}>Kontak</Link>
                        <Link to="/login">
                            <button style={{
                                background: '#009A44',
                                color: '#FFFFFF',
                                border: 'none',
                                padding: '0.6rem 1.5rem',
                                borderRadius: '8px',
                                fontWeight: '600',
                                cursor: 'pointer',
                                transition: 'all 0.2s'
                            }}>Masuk</button>
                        </Link>
                    </nav>
                </div>
            </header>

            <main style={{ flex: 1 }}>
                {children}
            </main>

            {/* Enhanced Professional Footer */}
            <footer style={{
                background: 'linear-gradient(135deg, #007A35 0%, #009A44 100%)',
                color: '#FFFFFF',
                padding: '3rem 0 1.5rem',
                marginTop: '4rem'
            }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem', marginBottom: '2rem' }}>
                        {/* Company Info */}
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                                <img src={logo} alt="Pegadaian Logo" style={{ height: '40px', filter: 'brightness(0) invert(1)' }} />
                                <h3 style={{ fontSize: '1.3rem', fontWeight: 'bold', margin: 0 }}>Pegadaian</h3>
                            </div>
                            <p style={{ fontSize: '0.95rem', lineHeight: 1.6, opacity: 0.9, marginBottom: '1rem' }}>
                                Platform gadai emas digital syariah yang aman, transparan, dan modern. Terpercaya sejak 1746.
                            </p>
                            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                                <a href="#" style={{ color: '#FFFFFF', opacity: 0.8, transition: 'opacity 0.2s' }}>
                                    <Facebook size={20} />
                                </a>
                                <a href="#" style={{ color: '#FFFFFF', opacity: 0.8, transition: 'opacity 0.2s' }}>
                                    <Twitter size={20} />
                                </a>
                                <a href="#" style={{ color: '#FFFFFF', opacity: 0.8, transition: 'opacity 0.2s' }}>
                                    <Instagram size={20} />
                                </a>
                                <a href="#" style={{ color: '#FFFFFF', opacity: 0.8, transition: 'opacity 0.2s' }}>
                                    <Linkedin size={20} />
                                </a>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h4 style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '1rem' }}>Tautan Cepat</h4>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                                <li style={{ marginBottom: '0.5rem' }}>
                                    <Link to="/" style={{ color: '#FFFFFF', textDecoration: 'none', opacity: 0.9, fontSize: '0.95rem' }}>Beranda</Link>
                                </li>
                                <li style={{ marginBottom: '0.5rem' }}>
                                    <Link to="/layanan" style={{ color: '#FFFFFF', textDecoration: 'none', opacity: 0.9, fontSize: '0.95rem' }}>Layanan Kami</Link>
                                </li>
                                <li style={{ marginBottom: '0.5rem' }}>
                                    <Link to="/cara-kerja" style={{ color: '#FFFFFF', textDecoration: 'none', opacity: 0.9, fontSize: '0.95rem' }}>Cara Kerja</Link>
                                </li>
                                <li style={{ marginBottom: '0.5rem' }}>
                                    <Link to="/faq" style={{ color: '#FFFFFF', textDecoration: 'none', opacity: 0.9, fontSize: '0.95rem' }}>FAQ</Link>
                                </li>
                                <li style={{ marginBottom: '0.5rem' }}>
                                    <Link to="/syarat" style={{ color: '#FFFFFF', textDecoration: 'none', opacity: 0.9, fontSize: '0.95rem' }}>Syarat & Ketentuan</Link>
                                </li>
                            </ul>
                        </div>

                        {/* Contact Info */}
                        <div>
                            <h4 style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '1rem' }}>Hubungi Kami</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <Phone size={18} />
                                    <span style={{ fontSize: '0.95rem', opacity: 0.9 }}>1500-300</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <Mail size={18} />
                                    <span style={{ fontSize: '0.95rem', opacity: 0.9 }}>info@pegadaian.co.id</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'start', gap: '0.75rem' }}>
                                    <MapPin size={18} style={{ marginTop: '0.2rem' }} />
                                    <span style={{ fontSize: '0.95rem', opacity: 0.9, lineHeight: 1.5 }}>
                                        Jl. Kramat Raya No. 162<br />
                                        Jakarta Pusat, DKI Jakarta
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Operating Hours */}
                        <div>
                            <h4 style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '1rem' }}>Jam Operasional</h4>
                            <div style={{ fontSize: '0.95rem', opacity: 0.9, lineHeight: 1.8 }}>
                                <p style={{ margin: '0.25rem 0' }}>Senin - Jumat: 08:00 - 16:00</p>
                                <p style={{ margin: '0.25rem 0' }}>Sabtu: 08:00 - 12:00</p>
                                <p style={{ margin: '0.25rem 0' }}>Minggu: Tutup</p>
                                <p style={{ margin: '1rem 0 0', fontSize: '0.9rem', opacity: 0.8 }}>* Jam operasional dapat berbeda di setiap cabang</p>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Bar */}
                    <div style={{
                        borderTop: '1px solid rgba(255, 255, 255, 0.2)',
                        paddingTop: '1.5rem',
                        marginTop: '2rem',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '1rem'
                    }}>
                        <p style={{ margin: 0, fontSize: '0.9rem', opacity: 0.9 }}>
                            &copy; 2026 PT Pegadaian (Persero). All rights reserved.
                        </p>
                        <div style={{ display: 'flex', gap: '1.5rem' }}>
                            <Link to="/privacy" style={{ color: '#FFFFFF', textDecoration: 'none', fontSize: '0.9rem', opacity: 0.9 }}>Kebijakan Privasi</Link>
                            <Link to="/terms" style={{ color: '#FFFFFF', textDecoration: 'none', fontSize: '0.9rem', opacity: 0.9 }}>Syarat Layanan</Link>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
