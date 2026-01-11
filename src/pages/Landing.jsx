
import NewsSection from '../components/NewsSection';
import PriceChart from '../components/PriceChart';
import Footer from '../components/Footer';
import logo from '../assets/logo_pegadaian.png';

const Landing = () => {
    return (
        <Layout>
            {/* Hero Section */}
            <div style={{ background: 'var(--color-green-primary)', color: 'white', padding: '4rem 0 2rem 0' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                        <img src={logo} alt="Pegadaian" style={{ height: '64px', width: 'auto' }} />
                    </div>
                    <h1 style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '1rem', letterSpacing: '-1px' }}>
                        Sistem Gadai Emas <span className="text-gold">Syariah</span>
                    </h1>
                    <p style={{ fontSize: '1.25rem', opacity: 0.9, maxWidth: '600px', margin: '0 auto 2rem' }}>
                        Aman, Amanah, dan Transparan dengan Teknologi Blockchain Smart Contract.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem' }}>
                        <Link to="/customer">
                            <Button variant="primary">Masuk sbg Nasabah</Button>
                        </Link>
                        <Link to="/officer">
                            <Button variant="outline" style={{ borderColor: 'var(--color-gold-primary)', color: 'var(--color-gold-primary)' }}>
                                Masuk sbg Petugas
                            </Button>
                        </Link>
                    </div>
                    <div style={{ marginTop: '1rem' }}>
                        <Link to="/regulator" style={{ fontSize: '0.875rem', opacity: 0.7, textDecoration: 'underline' }}>
                            Akses Regulator / Auditor (View Only)
                        </Link>
                    </div>
                </div>
            </div>

            {/* Diagram Harga Emas */}
            <div className="container" style={{ maxWidth: 900, margin: '0 auto', marginTop: -64, zIndex: 2, position: 'relative' }}>
                <PriceChart />
            </div>

            {/* Fitur Utama */}
            <div className="container" style={{ padding: '4rem 2rem 2rem 2rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    <div className="card" style={{ textAlign: 'center' }}>
                        <div style={{ margin: '0 auto 1rem', width: '48px', height: '48px', background: 'var(--color-green-light)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Lock size={24} color="var(--color-green-primary)" />
                        </div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>Blockchain Security</h3>
                        <p style={{ color: 'var(--color-gray-800)' }}>
                            Setiap transaksi dicatat dalam Smart Contract yang tidak dapat diubah, menjamin transparansi mutlak.
                        </p>
                    </div>
                    <div className="card" style={{ textAlign: 'center' }}>
                        <div style={{ margin: '0 auto 1rem', width: '48px', height: '48px', background: 'var(--color-gold-light)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <TrendingUp size={24} color="var(--color-gold-primary)" />
                        </div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>Harga Emas Real-time</h3>
                        <p style={{ color: 'var(--color-gray-800)' }}>
                            Penaksiran nilai emas mengikuti harga pasar terkini dari sumber terpercaya (Antam/Global).
                        </p>
                    </div>
                    <div className="card" style={{ textAlign: 'center' }}>
                        <div style={{ margin: '0 auto 1rem', width: '48px', height: '48px', background: 'var(--color-green-light)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Shield size={24} color="var(--color-green-primary)" />
                        </div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>Prinsip Syariah</h3>
                        <p style={{ color: 'var(--color-gray-800)' }}>
                            Bebas riba (bunga). Menggunakan akad Rahn (gadai) dan Ijarah (jasa simpan) yang sesuai syariat.
                        </p>
                    </div>
                </div>
            </div>

            {/* Berita & Info */}
            <div className="container" style={{ maxWidth: 900, margin: '0 auto', marginBottom: 32 }}>
                <NewsSection />
            </div>

            {/* Footer */}
            <Footer />
        </Layout>
    );
};

export default Landing;
