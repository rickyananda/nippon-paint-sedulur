import React, { useState, useEffect } from 'react';
import './App.css';

const products = [
  {id:1,name:"Weatherbond Advance-16",desc:"Cat tahan cuaca ultra premium, perlindungan 16 tahun",pack:"2.5L",price:"Rp 525.723",cat:"cat",badge:"Ultra Premium",icon:"🛡️"},
  {id:2,name:"Weatherbond Advance-16",desc:"Cat tahan cuaca ultra premium, perlindungan 16 tahun",pack:"20L",price:"Rp 3.785.704",cat:"cat",badge:"Ultra Premium",icon:"🛡️"},
  {id:3,name:"Weatherbond Ultimate",desc:"Cat tahan cuaca ultra premium, perlindungan 16 tahun",pack:"2.5L",price:"Rp 417.513",cat:"cat",badge:"Ultra Premium",icon:"🛡️"},
  {id:4,name:"Weatherbond Ultimate",desc:"Cat tahan cuaca ultra premium, perlindungan 16 tahun",pack:"15L",price:"Rp 2.254.512",cat:"cat",badge:"Ultra Premium",icon:"🛡️"},
  {id:5,name:"Weatherbond Solareflect",desc:"Cat tahan cuaca ultra premium, perlindungan 12 tahun",pack:"2.5L",price:"Rp 379.618",cat:"cat",badge:"Ultra Premium",icon:"☀️"},
  {id:6,name:"Weatherbond Solareflect",desc:"Cat tahan cuaca ultra premium, perlindungan 12 tahun",pack:"20L",price:"Rp 2.733.707",cat:"cat",badge:"Ultra Premium",icon:"☀️"},
  {id:7,name:"Weatherbond Max",desc:"Cat tahan cuaca ultra premium, perlindungan 8 tahun",pack:"2.5L",price:"Rp 340.245",cat:"cat",badge:"Ultra Premium",icon:"💪"},
  {id:8,name:"Weatherbond Max",desc:"Cat tahan cuaca ultra premium, perlindungan 8 tahun",pack:"20L",price:"Rp 2.450.416",cat:"cat",badge:"Ultra Premium",icon:"💪"},
  {id:9,name:"Weatherbond",desc:"Cat tahan cuaca premium, perlindungan 5 tahun",pack:"2.5L",price:"Rp 296.650",cat:"cat",badge:"Premium",icon:"🌧️"},
  {id:10,name:"Weatherbond",desc:"Cat tahan cuaca premium, perlindungan 5 tahun",pack:"20L",price:"Rp 2.136.315",cat:"cat",badge:"Premium",icon:"🌧️"},
  {id:11,name:"Spot-less Plus Matt",desc:"Cat anti-noda, anti-kuman, menetralisir formaldehida",pack:"2.5L",price:"Rp 291.316",cat:"cat",badge:"Premium",icon:"✨"},
  {id:12,name:"Spot-less Plus Matt",desc:"Cat anti-noda, anti-kuman, menetralisir formaldehida",pack:"20L",price:"Rp 2.098.540",cat:"cat",badge:"Premium",icon:"✨"},
  {id:13,name:"Spot-less Plus Sheen",desc:"Cat anti-noda, anti-kuman, menetralisir formaldehida",pack:"2.5L",price:"Rp 291.316",cat:"cat",badge:"Premium",icon:"✨"},
  {id:14,name:"Spot-less Plus Sheen",desc:"Cat anti-noda, anti-kuman, menetralisir formaldehida",pack:"20L",price:"Rp 2.098.540",cat:"cat",badge:"Premium",icon:"✨"},
  {id:15,name:"Spot-less",desc:"Cat premium anti-noda",pack:"2.5L",price:"Rp 238.978",cat:"cat",badge:"Premium",icon:"🧹"},
  {id:16,name:"Spot-less",desc:"Cat premium anti-noda",pack:"20L",price:"Rp 1.721.870",cat:"cat",badge:"Premium",icon:"🧹"},
  {id:17,name:"Easywash",desc:"Cat premium mudah dibersihkan, tahan sikat 10.000x",pack:"2.5L",price:"Rp 193.057",cat:"cat",badge:"Premium",icon:"🧽"},
  {id:18,name:"Easywash",desc:"Cat premium mudah dibersihkan, tahan sikat 10.000x",pack:"20L",price:"Rp 1.390.472",cat:"cat",badge:"Premium",icon:"🧽"},
  {id:19,name:"Vinilex (Silver-Ion)",desc:"Cat tembok anti-kuman",pack:"5Kg",price:"Rp 181.409",cat:"cat",badge:"Medium",icon:"🏠"},
  {id:20,name:"Vinilex (Silver-Ion)",desc:"Cat tembok anti-kuman",pack:"25Kg",price:"Rp 861.805",cat:"cat",badge:"Medium",icon:"🏠"},
  {id:21,name:"Vinilex Exterior",desc:"Cat tembok ketahanan sikat 2000x",pack:"5Kg",price:"Rp 197.238",cat:"cat",badge:"Medium",icon:"🏡"},
  {id:22,name:"Vinilex Exterior",desc:"Cat tembok ketahanan sikat 2000x",pack:"25Kg",price:"Rp 937.026",cat:"cat",badge:"Medium",icon:"🏡"},
  {id:23,name:"Elastex Fiberflex PU",desc:"Cat waterproofing perlindungan 12 tahun",pack:"1Kg",price:"Rp 75.000",cat:"water",badge:"Ultra Premium",icon:"💧"},
  {id:24,name:"Elastex Fiberflex PU",desc:"Cat waterproofing perlindungan 12 tahun",pack:"4Kg",price:"Rp 285.000",cat:"water",badge:"Ultra Premium",icon:"💧"},
  {id:25,name:"Elastex Fiberflex PU",desc:"Cat waterproofing perlindungan 12 tahun",pack:"20Kg",price:"Rp 1.285.000",cat:"water",badge:"Ultra Premium",icon:"💧"},
  {id:26,name:"Bee Brand 1000",desc:"Cat enamel premium",pack:"1Kg",price:"Rp 92.000",cat:"kayu",badge:"Premium",icon:"🪵"},
  {id:27,name:"Woodstain (Water-Based)",desc:"Cat varnish water-based untuk kayu",pack:"1Kg",price:"Rp 107.500",cat:"kayu",badge:"Premium",icon:"🪵"},
  {id:28,name:"Komilex",desc:"Cat tembok ekonomis",pack:"1 Galon",price:"Rp 110.000",cat:"ekon",badge:"Ekonomis",icon:"🎨"},
  {id:29,name:"Komilex Warna Spesial",desc:"Cat tembok ekonomis warna spesial",pack:"1 Galon",price:"Rp 155.000",cat:"ekon",badge:"Ekonomis",icon:"🎨"},
  {id:30,name:"Pylox Basic",desc:"Cat semprot serbaguna",pack:"1 pcs",price:"Rp 32.500",cat:"ekon",badge:"Ekonomis",icon:"🖌️"},
];

const featured = [
  {name:"Weatherbond Series",desc:"Cat tahan cuaca ultra premium dengan perlindungan hingga 16 tahun.",icon:"🛡️",grad:"linear-gradient(135deg,#e3f2fd,#bbdefb)"},
  {name:"Spot-less Plus",desc:"Cat anti-noda, anti-kuman, dan menetralisir udara.",icon:"✨",grad:"linear-gradient(135deg,#fce4ec,#f8bbd0)"},
  {name:"Easywash",desc:"Cat premium mudah dibersihkan, tahan sikat 10.000x.",icon:"🧽",grad:"linear-gradient(135deg,#e8f5e9,#c8e6c9)"},
  {name:"Elastex Waterproofing",desc:"Cat pelapis anti-bocor, perlindungan hingga 12 tahun.",icon:"💧",grad:"linear-gradient(135deg,#fff3e0,#ffe0b2)"},
  {name:"Vinilex Series",desc:"Cat tembok #1 di Indonesia.",icon:"🏠",grad:"linear-gradient(135deg,#f3e5f5,#e1bee7)"},
  {name:"Woodstain",desc:"Cat varnish water-based untuk kayu.",icon:"🪵",grad:"linear-gradient(135deg,#efebe9,#d7ccc8)"},
  {name:"Bodelac 2-in-1",desc:"Cat dasar sekaligus cat akhir, anti-karat.",icon:"🔩",grad:"linear-gradient(135deg,#e0f7fa,#b2ebf2)"},
  {name:"Momento Series",desc:"Cat special effect dengan tampilan mewah.",icon:"🖼️",grad:"linear-gradient(135deg,#fff9c4,#fff176)"},
];

const advantages = [
  {icon:"✅",title:"Produk 100% Asli",desc:"Dealer resmi Nippon Paint. Semua produk dijamin original."},
  {icon:"💰",title:"Harga Bersaing",desc:"Harga kompetitif langsung dari distributor."},
  {icon:"🚚",title:"Pengiriman Cepat",desc:"Melayani pengiriman ke seluruh Surabaya."},
  {icon:"🎨",title:"Jasa Tinting",desc:"Layanan pencampuran warna dengan mesin profesional."},
  {icon:"📋",title:"Konsultasi Gratis",desc:"Tim kami siap membantu memilih produk yang tepat."},
  {icon:"🏢",title:"Melayani Proyek",desc:"Siap supply proyek besar dengan harga khusus."},
];

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);
  return (
    <header className={scrolled?'scrolled':''}>
      <div className="top-bar">
        <span>📞 Order: (031) 398 3518 | 398 2342 | 398 2582</span>
        <span>📱 <a href="https://wa.me/6282142078380">0821-4207-8380</a> | <a href="https://wa.me/6282142078381">0821-4207-8381</a></span>
      </div>
      <nav>
        <div className="logo">
          <div className="logo-icon">NP</div>
          <div><h1>SEDULUR</h1><span>Dealer Resmi Nippon Paint Surabaya</span></div>
        </div>
        <div className={`nav-links ${open?'active':''}`}>
          <a href="#home" onClick={()=>setOpen(false)}>Beranda</a>
          <a href="#produk" onClick={()=>setOpen(false)}>Produk</a>
          <a href="#harga" onClick={()=>setOpen(false)}>Harga</a>
          <a href="#tentang" onClick={()=>setOpen(false)}>Tentang</a>
          <a href="#kontak" onClick={()=>setOpen(false)}>Kontak</a>
        </div>
        <div className="hamburger" onClick={()=>setOpen(!open)}>☰</div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <h2>🎨 Toko SEDULUR</h2>
      <p>Dealer Resmi Nippon Paint di Surabaya. Menyediakan cat tembok, waterproofing, cat kayu & besi, serta semua kebutuhan pengecatan Anda!</p>
      <a href="#produk" className="hero-btn">Lihat Produk Kami</a>
    </section>
  );
}

function Advantages() {
  return (
    <section className="section">
      <div className="section-title"><h2>Kenapa Beli di SEDULUR?</h2><p>Kami memberikan pelayanan terbaik untuk kebutuhan cat Anda</p></div>
      <div className="adv-grid">
        {advantages.map((a,i) => (
          <div key={i} className="adv-card"><div className="adv-icon">{a.icon}</div><h3>{a.title}</h3><p>{a.desc}</p></div>
        ))}
      </div>
    </section>
  );
}

function Featured() {
  return (
    <section className="section white" id="produk">
      <div className="section-title"><h2>Produk Unggulan</h2><p>Pilihan produk terbaik dari Nippon Paint</p></div>
      <div className="product-grid">
        {featured.map((p,i) => (
          <div key={i} className="product-card">
            <div className="product-img" style={{background:p.grad}}>{p.icon}</div>
            <div className="product-info"><h3>{p.name}</h3><p>{p.desc}</p><span className="badge">Premium</span></div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Promo() {
  return (
    <div className="promo-banner">
      <h3>🔥 PROMO BULAN INI! 🔥</h3>
      <p>Dapatkan diskon spesial untuk pembelian produk Nippon Paint tertentu!</p>
      <span className="promo-tag">Hubungi Kami untuk Info Promo</span>
    </div>
  );
}

function PriceList() {
  const [filter, setFilter] = useState('all');
  const cats = [{k:'all',l:'Semua'},{k:'cat',l:'Cat Tembok'},{k:'water',l:'Waterproofing'},{k:'kayu',l:'Cat Kayu'},{k:'ekon',l:'Ekonomis'}];
  const filtered = filter==='all' ? products : products.filter(p=>p.cat===filter);
  return (
    <section className="section" id="harga">
      <div className="section-title"><h2>Daftar Harga Ready Mix</h2><p>Harga jual di Toko SEDULUR (update Mei 2026)</p></div>
      <div className="price-section">
        <div className="cat-tabs">
          {cats.map(c => <span key={c.k} className={`cat-tab ${filter===c.k?'active':''}`} onClick={()=>setFilter(c.k)}>{c.l}</span>)}
        </div>
        <table className="price-table">
          <thead><tr><th>No</th><th>Produk</th><th>Kemasan</th><th>Harga</th><th>Kategori</th></tr></thead>
          <tbody>
            {filtered.map((p,i) => (
              <tr key={p.id}><td>{i+1}</td><td>{p.name}</td><td>{p.pack}</td><td className="price-tag">{p.price}</td><td>{p.badge}</td></tr>
            ))}
          </tbody>
        </table>
        <p className="note">* Harga dapat berubah sewaktu-waktu. Hubungi kami untuk harga terbaru.</p>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section white" id="tentang">
      <div className="section-title"><h2>Tentang Toko SEDULUR</h2><p>Dealer Resmi Nippon Paint di Surabaya</p></div>
      <div className="about-text">
        <p><strong>Toko SEDULUR</strong> adalah dealer resmi Nippon Paint di Surabaya yang melayani kebutuhan cat untuk rumah, gedung, dan proyek. Kami menyediakan lengkap produk Nippon Paint mulai dari cat tembok, waterproofing, cat kayu & besi, hingga cat special effect.</p>
        <p>Dengan pengalaman bertahun-tahun, kami siap memberikan konsultasi dan rekomendasi produk yang tepat untuk proyek Anda. Kami juga melayani jasa tinting (pencampuran warna) dengan mesin profesional.</p>
        <p>Kunjungi toko kami atau hubungi kami untuk mendapatkan penawaran harga terbaik!</p>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section" id="kontak">
      <div className="section-title"><h2>Hubungi Kami</h2><p>Kami siap melayani Anda</p></div>
      <div className="contact-grid">
        <div className="contact-card">
          <h3>📍 Alamat Toko</h3>
          <div className="contact-item"><span className="ci">🏠</span><span>Surabaya, Jawa Timur, Indonesia</span></div>
          <div className="contact-item"><span className="ci">🕐</span><span>Senin - Sabtu: 08.00 - 17.00 WIB<br/>Minggu: Tutup</span></div>
        </div>
        <div className="contact-card">
          <h3>📞 Kontak</h3>
          <div className="contact-item"><span className="ci">☎️</span><span><strong>Order:</strong> (031) 398 3518, 398 2342, 398 2582</span></div>
          <div className="contact-item"><span className="ci">📠</span><span><strong>Fax:</strong> (031) 398 2285</span></div>
          <div className="contact-item"><span className="ci">📱</span><span><strong>WhatsApp:</strong> <a href="https://wa.me/6282142078380">0821-4207-8380</a>, <a href="https://wa.me/6282142078381">0821-4207-8381</a></span></div>
          <div className="contact-item"><span className="ci">👤</span><span><strong>CS:</strong> (031) 398 2244</span></div>
        </div>
        <div className="contact-card">
          <h3>💬 Chat WhatsApp</h3>
          <p style={{color:'#555',marginBottom:15}}>Klik tombol di bawah untuk langsung chat WhatsApp kami:</p>
          <a href="https://wa.me/6282142078380?text=Halo%20Toko%20SEDULUR,%20saya%20ingin%20bertanya%20tentang%20produk%20Nippon%20Paint" className="wa-btn">💬 Chat via WhatsApp</a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="footer-content">
        <div className="footer-col"><h4>Toko SEDULUR</h4><p>Dealer Resmi Nippon Paint Surabaya. Menyediakan semua kebutuhan cat untuk rumah, gedung, dan proyek Anda.</p></div>
        <div className="footer-col"><h4>Produk Kami</h4><a href="#produk">Cat Tembok</a><a href="#produk">Waterproofing</a><a href="#produk">Cat Kayu & Besi</a><a href="#produk">Cat Special Effect</a></div>
        <div className="footer-col"><h4>Layanan</h4><a href="#kontak">Konsultasi Gratis</a><a href="#kontak">Jasa Tinting</a><a href="#kontak">Pengiriman</a><a href="#kontak">Harga Proyek</a></div>
        <div className="footer-col"><h4>Kontak</h4><p>📞 (031) 398 3518</p><p>📱 0821-4207-8380</p><p>📠 (031) 398 2285</p></div>
      </div>
      <div className="footer-bottom"><p>© 2026 Toko SEDULUR - Dealer Resmi Nippon Paint Surabaya</p></div>
    </footer>
  );
}

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <Advantages />
      <Featured />
      <Promo />
      <PriceList />
      <About />
      <Contact />
      <Footer />
      <a href="https://wa.me/6282142078380?text=Halo%20Toko%20SEDULUR" className="wa-float">💬</a>
    </div>
  );
}

export default App;
