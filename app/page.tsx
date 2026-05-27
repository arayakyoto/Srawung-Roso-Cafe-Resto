'use client';

import { useMemo, useState } from 'react';

type MenuItem = {
  name: string;
  desc: string;
  price: number;
  img: string;
};

type CartItem = {
  name: string;
  price: number;
};

const menuData = {
  food: [
    {
      name: 'Lesah Ayam Santan',
      desc: 'Ayam lembut dengan kuah santan gurih.',
      price: 18000,
      img: 'images/Menu Olahan Ayam & Telur/Lesah Ayam Santan.png',
    },
    {
      name: 'Ayam Jumbo Crispy + Nasi',
      desc: 'Ayam goreng renyah ukuran jumbo.',
      price: 30000,
      img: 'images/Menu Olahan Ayam & Telur/Ayam Jumbo Crispy + Nasi.png',
    },
    {
      name: 'Ayam Goreng Srawung Roso + Nasi',
      desc: 'Ayam goreng bumbu rempah.',
      price: 29000,
      img: 'images/Menu Olahan Ayam & Telur/Ayam Goreng Srawung Roso + Nasi.png',
    },
    {
      name: 'Ayam Bakar + Nasi',
      desc: 'Ayam bakar bumbu kecap manis.',
      price: 30000,
      img: 'images/Menu Olahan Ayam & Telur/Ayam Bakar + Nasi.png',
    },
    {
      name: 'Dadar Crispy + Nasi',
      desc: 'Telur dadar goreng renyah.',
      price: 18000,
      img: 'images/Menu Olahan Ayam & Telur/Dadar Crispy + Nasi.png',
    },
  ],
   seafood: [
    {
      name: 'Lele Goreng + Nasi',
      desc: 'Ikan lele goreng gurih.',
      price: 18000,
      img: 'images/Menu Olahan Ikan/Lele Goreng + Nasi.png',
    },
    {
      name: 'Lele Bakar + Nasi',
      desc: 'Lele bakar dengan sambal.',
      price: 19000,
      img: 'images/Menu Olahan Ikan/Lele Bakar + Nasi.png',
    },
    {
      name: 'Nila Goreng + Nasi',
      desc: 'Ikan nila goreng renyah.',
      price: 25000,
      img: 'images/Menu Olahan Ikan/Nila Goreng + Nasi.png',
    },
    {
      name: 'Nila Bakar + Nasi',
      desc: 'Nila bakar empuk.',
      price: 26000,
      img: 'images/Menu Olahan Ikan/Nila Bakar + Nasi.png',
    },
  ],
  noodle: [
    {
      name: 'Nasgor Srawung Roso',
      desc: 'Nasi goreng spesial resto.',
      price: 28000,
      img: 'images/Menu Nasi Goreng + Mie/Nasi Goreng Srawung Roso.png',
    },
    {
      name: 'Nasgor Seafood',
      desc: 'Nasi goreng topping seafood.',
      price: 28000,
      img: 'images/Menu Nasi Goreng + Mie/Nasi Goreng Seafood.png',
    },
    {
      name: 'Nasgor Lava Pijar',
      desc: 'Nasi goreng pedas lava.',
      price: 23000,
      img: 'images/Menu Nasi Goreng + Mie/Nasi Goreng Lava Pijar.png',
    },
    {
      name: 'Mie Latanza',
      desc: 'Mie resep khas.',
      price: 21000,
      img: 'images/Menu Nasi Goreng + Mie/Mie Latanza.png',
    },
    {
      name: 'Mie Goreng',
      desc: 'Mie goreng jawa.',
      price: 18000,
      img: 'images/Menu Nasi Goreng + Mie/Mie Goreng.png',
    },
    {
      name: 'Mie Rebus',
      desc: 'Mie rebus kuah kaldu.',
      price: 19000,
      img: 'images/Menu Nasi Goreng + Mie/Mie Rebus.png',
    },
  ],
  snacks: [
    {
      name: 'Tempe Goreng',
      desc: 'Tempe goreng tepung renyah.',
      price: 10000,
      img: 'images/Camilan/Tempe Goreng.png',
    },
    {
      name: 'Tahu Goreng',
      desc: 'Tahu goreng crispy.',
      price: 10000,
      img: 'images/Camilan/Tahu Goreng.png',
    },
    {
      name: 'Pisang Goreng',
      desc: 'Pisang goreng madu/keju.',
      price: 10000,
      img: 'images/Camilan/Pisang Goreng.png',
    },
    {
      name: 'Kentang Goreng',
      desc: 'French fries.',
      price: 10000,
      img: 'images/Camilan/Kentang Goreng.png',
    },
    {
      name: 'Ketela Goreng',
      desc: 'Singkong goreng.',
      price: 7000,
      img: 'images/Camilan/Ketela Goreng.png',
    },
  ],
  drinks: [   
    {
      name: 'Teh Panas / Es Teh',
      desc: 'Teh melati segar.',
      price: 7000,
      img: 'images/Minuman/Teh Panas  Es Teh.png',
    },
    {
      name: 'Teh / Es Teh Gula Batu',
      desc: 'Teh dengan gula batu.',
      price: 8000,
      img: 'images/Minuman/Teh  Es Teh Gula Batu.png',
    },
    {
      name: 'Jahe Sere Gula Batu',
      desc: 'Wedang jahe sereh hangat.',
      price: 10000,
      img: 'images/Minuman/Jahe Sere Gula Batu.png',
    },
    {
      name: 'Air Mineral',
      desc: 'Air Putih Mineral.',
      price: 8000,
      img: 'images/Minuman/Air Mineral.png',
    },
    {
      name: 'Jeruk Panas / Es Jeruk',
      desc: 'Jus jeruk peras segar.',
      price: 7000,
      img: 'images/Minuman/Jeruk Panas  Es Jeruk.png',
    },
    {
      name: 'Lemon Tea Panas / Es',
      desc: 'Teh lemon segar.',
      price: 9000,
      img: 'images/Minuman/Lemon Tea Panas  Es.png',
    },
    {
      name: 'Teh Sereh + Jeruk Nipis + Gula Batu',
      desc: 'Kombinasi segar.',
      price: 10000,
      img: 'images/Minuman/Teh Sereh + Jeruk Nipis + Gula Batu.png',
    },
    {
      name: 'Teh Jahe',
      desc: 'Teh jahe hangat.',
      price: 8000,
      img: 'images/Minuman/Teh Jahe.png',
    },
    {
      name: 'Monjareh (Lemon + Jahe + Sereh)',
      desc: 'Minuman herbal segar.',
      price: 12000,
      img: 'images/Minuman/Monjareh (Lemon + Jahe + Sereh).png',
    },
  ],
  Juice: [   
    {
      name: 'Jus Mangga',
      desc: 'Jus mangga harum manis.',
      price: 10000,
      img: 'images/Aneka Jus/Jus Mangga.png',
    },
    {
      name: 'Jus Melon',
      desc: 'Jus melon segar.',
      price: 10000,
      img: 'images/Aneka Jus/Jus Lemon.png',
    },
    {
      name: 'Jus Semangka',
      desc: 'Jus semangka merah.',
      price: 10000,
      img: 'images/Aneka Jus/Jus Semangka.png',
    },
    {
      name: 'Jus Alpukat',
      desc: 'Jus alpukat kental.',
      price: 10000,
      img: 'images/Aneka Jus/Jus Alpukat.png',
    },
    {
      name: 'Jus Wortel',
      desc: 'Jus wortel sehat.',
      price: 10000,
      img: 'images/Aneka Jus/Jus Wortel.png',
    },
    {
      name: 'Jus Tomat',
      desc: 'Jus tomat segar.',
      price: 10000,
      img: 'images/Aneka Jus/Jus Tomat.png',
    },
    {
      name: 'Jus Buah Naga',
      desc: 'Jus buah naga merah.',
      price: 10000,
      img: 'images/Aneka Jus/Jus Buah Naga.png',
    },
    {
      name: 'Legen Badek',
      desc: 'Minuman tradisional legen.',
      price: 10000,
      img: 'images/Aneka Jus/Jus Lemen Badek.png',
    },
  ],
};

export default function Home() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.price, 0),
    [cart],
  );

  const addToCart = (item: MenuItem) => {
    setCart((current) => [...current, { name: item.name, price: item.price }]);
  };

  const removeFromCart = (index: number) => {
    setCart((current) => current.filter((_, currentIndex) => currentIndex !== index));
  };

  const handleBookingSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    alert('Booking berhasil dikirim! Kami akan menghubungi Anda segera.');
    event.currentTarget.reset();
  };

  return (
    <main>
      <style jsx global>{`
        :root {
          --primary: #8D6E63;
          --primary-dark: #5D4037;
          --accent: #FFB74D;
          --bg-light: #FFF8E1;
          --text-dark: #3E2723;
          --text-light: #FFFFFF;
          --gray: #E0E0E0;
          --shadow: 0 4px 6px rgba(0,0,0,0.1);
          --radius: 12px;
          --transition: all 0.3s ease;
        }

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        body {
          background-color: var(--bg-light);
          color: var(--text-dark);
          line-height: 1.6;
          padding-bottom: 80px;
        }

        a {
          text-decoration: none;
          color: inherit;
        }

        ul {
          list-style: none;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .btn {
          display: inline-block;
          padding: 10px 20px;
          border-radius: var(--radius);
          cursor: pointer;
          border: none;
          font-weight: 600;
          transition: var(--transition);
        }

        .btn-primary {
          background-color: var(--primary);
          color: var(--text-light);
        }

        .btn-primary:hover {
          background-color: var(--primary-dark);
          transform: translateY(-2px);
        }

        .btn-accent {
          background-color: var(--accent);
          color: var(--text-dark);
        }

        .btn-accent:hover {
          filter: brightness(1.1);
          transform: translateY(-2px);
        }

        .btn-outline {
          border: 2px solid var(--primary);
          color: var(--primary);
          background: transparent;
        }

        .btn-outline:hover {
          background: var(--primary);
          color: white;
        }

        .btn-outline-light {
          border: 2px solid white;
          color: white;
          background: transparent;
        }

        .btn-outline-light:hover {
          background: white;
          color: var(--text-dark);
        }

        .section-title {
          text-align: center;
          margin-bottom: 40px;
          font-size: 2rem;
          color: var(--primary-dark);
          position: relative;
        }

        .section-title::after {
          content: '';
          display: block;
          width: 60px;
          height: 3px;
          background: var(--accent);
          margin: 10px auto 0;
          border-radius: 2px;
        }

        .category-title {
          margin: 40px 0 20px;
          font-size: 1.5rem;
          color: var(--primary);
          border-left: 5px solid var(--accent);
          padding-left: 15px;
          background: rgba(255, 255, 255, 0.5);
          padding-top: 5px;
          padding-bottom: 5px;
          border-radius: 0 var(--radius) var(--radius) 0;
        }

        header {
          background-color: #fff;
          box-shadow: var(--shadow);
          position: sticky;
          top: 0;
          z-index: 1000;
        }

        nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 70px;
        }

        .logo {
          font-size: 1.5rem;
          font-weight: bold;
          color: var(--primary-dark);
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .nav-links {
          display: flex;
          gap: 20px;
        }

        .nav-links a {
          font-weight: 500;
          color: var(--text-dark);
          transition: var(--transition);
        }

        .nav-links a:hover,
        .nav-links a.active {
          color: var(--accent);
        }

        .cart-icon-wrapper {
          position: relative;
          cursor: pointer;
          font-size: 1.2rem;
          color: var(--primary);
        }

        .cart-count {
          position: absolute;
          top: -8px;
          right: -8px;
          background-color: #d32f2f;
          color: white;
          font-size: 0.7rem;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* hero styles moved to globals.css to share between pages */

        .menu-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 25px;
          margin-bottom: 20px;
        }

        .menu-card {
          background: white;
          border-radius: var(--radius);
          overflow: hidden;
          box-shadow: var(--shadow);
          transition: var(--transition);
          display: flex;
          flex-direction: column;
        }

        .menu-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.15);
        }

        .menu-img {
          width: 100%;
          height: 180px;
          object-fit: cover;
        }

        .menu-content {
          padding: 15px;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }

        .menu-title {
          font-size: 1rem;
          font-weight: bold;
          margin-bottom: 5px;
          color: var(--text-dark);
          line-height: 1.3;
        }

        .menu-desc {
          font-size: 0.8rem;
          color: #666;
          margin-bottom: 15px;
          flex-grow: 1;
        }

        .menu-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: auto;
        }

        .menu-price {
          font-weight: bold;
          color: var(--primary);
          font-size: 1.1rem;
        }

        .booking-section {
          background-color: white;
          padding: 60px 0;
          margin-bottom: 50px;
        }

        .booking-container {
          max-width: 600px;
          margin: 0 auto;
          background: var(--bg-light);
          padding: 40px;
          border-radius: var(--radius);
          box-shadow: var(--shadow);
          border: 1px solid var(--gray);
        }

        .form-group {
          margin-bottom: 20px;
        }

        .form-group label {
          display: block;
          margin-bottom: 8px;
          font-weight: 600;
          color: var(--primary-dark);
        }

        .form-control {
          width: 100%;
          padding: 12px;
          border: 1px solid #ccc;
          border-radius: 8px;
          font-size: 1rem;
          transition: var(--transition);
        }

        .form-control:focus {
          outline: none;
          border-color: var(--primary);
          box-shadow: 0 0 0 3px rgba(141, 110, 99, 0.2);
        }

        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0,0,0,0.5);
          display: flex;
          justify-content: flex-end;
          opacity: 0;
          visibility: hidden;
          transition: var(--transition);
          z-index: 2000;
        }

        .modal-overlay.active {
          opacity: 1;
          visibility: visible;
        }

        .cart-sidebar {
          width: 100%;
          max-width: 400px;
          background: white;
          height: 100%;
          display: flex;
          flex-direction: column;
          transform: translateX(100%);
          transition: transform 0.3s ease-out;
          box-shadow: -5px 0 15px rgba(0,0,0,0.1);
        }

        .modal-overlay.active .cart-sidebar {
          transform: translateX(0);
        }

        .cart-header {
          padding: 20px;
          background: var(--primary);
          color: white;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .close-cart {
          background: none;
          border: none;
          color: white;
          font-size: 1.5rem;
          cursor: pointer;
        }

        .cart-body {
          flex-grow: 1;
          overflow-y: auto;
          padding: 20px;
        }

        .cart-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;
          padding-bottom: 15px;
          border-bottom: 1px solid var(--gray);
        }

        .item-info h4 {
          font-size: 0.95rem;
          margin-bottom: 4px;
        }

        .item-info p {
          font-size: 0.9rem;
        }

        .remove-item {
          background: #f44336;
          color: white;
          border: none;
          border-radius: 50%;
          width: 28px;
          height: 28px;
          cursor: pointer;
        }

        .cart-footer {
          padding: 20px;
          border-top: 1px solid var(--gray);
          background: #fafafa;
        }

        .cart-total {
          display: flex;
          justify-content: space-between;
          margin-bottom: 15px;
          font-size: 1.1rem;
          font-weight: bold;
        }

        .checkout-btn {
          width: 100%;
          padding: 12px;
          font-size: 1rem;
        }

        footer {
          background-color: var(--primary-dark);
          color: white;
          padding: 40px 0 20px;
          text-align: center;
        }

        .footer-content {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 20px;
          margin-bottom: 20px;
          text-align: left;
        }

        .footer-section {
          flex: 1;
          min-width: 200px;
        }

        .footer-section h3 {
          margin-bottom: 15px;
          color: var(--accent);
        }

        .footer-links {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .footer-links a {
          color: #f5f5f5;
          transition: var(--transition);
        }

        .footer-links a:hover {
          color: var(--accent);
        }

        .footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.1);
          padding-top: 15px;
          font-size: 0.9rem;
        }

        @media (max-width: 768px) {
          nav {
            flex-direction: column;
            height: auto;
            padding: 15px 0;
            gap: 15px;
          }

          .nav-links {
            flex-wrap: wrap;
            justify-content: center;
          }

          .hero h1 {
            font-size: 2rem;
          }

          .hero {
            height: 400px;
          }

          .menu-grid {
            grid-template-columns: 1fr;
          }

          .menu-img {
            height: 200px;
          }

          .container {
            padding: 0 15px;
          }

          .booking-container {
            padding: 25px;
          }

          .footer-content {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>

      <header>
        <div className="container">
          <nav>
            <div className="logo" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <img src="/images/logo.svg" alt="Srawung Roso Logo" style={{ width: 32, height: 32, display: 'inline-block', verticalAlign: 'middle' }} />
              <span>Srawung Roso</span>
            </div>
            <div className="nav-links">
              <a href="#menu" className="active">Menu</a>
              <a href="#booking">Booking</a>
              <a href="app/page2">Tentang</a>
              <a href="#contact">Kontak</a>
            </div>
            <div
              className="cart-icon-wrapper"
              onClick={() => setIsCartOpen(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  setIsCartOpen(true);
                }
              }}
            >
              <span>🛒</span>
              <span className="cart-count">{cart.length}</span>
            </div>
          </nav>
        </div>
      </header>

      <section id="hero" className="hero">
        <div className="container">
          <h1>Srawung Roso Cafe &amp; Resto</h1>
          <p>
            Nikmati hidangan lezat dengan suasana alam Ketep yang asri. Pesan online atau booking meja sekarang.
          </p>
          <a href="#menu" className="btn btn-accent">
            Lihat Menu
          </a>
          <a href="#booking" className="btn btn-outline-light" style={{ marginLeft: 10 }}>
            Booking Meja
          </a>
        </div>
      </section>

      <section id="menu" className="container">
        <h2 className="section-title">Daftar Menu</h2>
        <div className="category-title">Menu Olahan Ayam & Telur</div>
        <div className="menu-grid">
          {menuData.food.map((item) => (
            <div className="menu-card" key={item.name}>
              <img src={item.img} alt={item.name} className="menu-img" />
              <div className="menu-content">
                <h3 className="menu-title">{item.name}</h3>
                <p className="menu-desc">{item.desc}</p>
                <div className="menu-footer">
                  <span className="menu-price">Rp {item.price.toLocaleString('id-ID')}</span>
                  <button
                    type="button"
                    className="btn btn-accent add-to-cart"
                    onClick={() => addToCart(item)}
                  >
                    Tambah
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="category-title">Menu Olahan Ikan</div>
        <div className="menu-grid">
          {menuData.seafood.map((item) => (
            <div className="menu-card" key={item.name}>
              <img src={item.img} alt={item.name} className="menu-img" />
              <div className="menu-content">
                <h3 className="menu-title">{item.name}</h3>
                <p className="menu-desc">{item.desc}</p>
                <div className="menu-footer">
                  <span className="menu-price">Rp {item.price.toLocaleString('id-ID')}</span>
                  <button
                    type="button"
                    className="btn btn-accent add-to-cart"
                    onClick={() => addToCart(item)}
                  >
                    Tambah
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="category-title">Menu Nasi Goreng & Mie</div>
        <div className="menu-grid">
          {menuData.noodle.map((item) => (
            <div className="menu-card" key={item.name}>
              <img src={item.img} alt={item.name} className="menu-img" />
              <div className="menu-content">
                <h3 className="menu-title">{item.name}</h3>
                <p className="menu-desc">{item.desc}</p>
                <div className="menu-footer">
                  <span className="menu-price">Rp {item.price.toLocaleString('id-ID')}</span>
                  <button
                    type="button"
                    className="btn btn-accent add-to-cart"
                    onClick={() => addToCart(item)}
                  >
                    Tambah
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="category-title">Camilan</div>
        <div className="menu-grid">
          {menuData.snacks.map((item) => (
            <div className="menu-card" key={item.name}>
              <img src={item.img} alt={item.name} className="menu-img" />
              <div className="menu-content">
                <h3 className="menu-title">{item.name}</h3>
                <p className="menu-desc">{item.desc}</p>
                <div className="menu-footer">
                  <span className="menu-price">Rp {item.price.toLocaleString('id-ID')}</span>
                  <button
                    type="button"
                    className="btn btn-accent add-to-cart"
                    onClick={() => addToCart(item)}
                  >
                    Tambah
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="category-title">Minuman</div>
        <div className="menu-grid">
          {menuData.drinks.map((item) => (
            <div className="menu-card" key={item.name}>
              <img src={item.img} alt={item.name} className="menu-img" />
              <div className="menu-content">
                <h3 className="menu-title">{item.name}</h3>
                <p className="menu-desc">{item.desc}</p>
                <div className="menu-footer">
                  <span className="menu-price">Rp {item.price.toLocaleString('id-ID')}</span>
                  <button
                    type="button"
                    className="btn btn-accent add-to-cart"
                    onClick={() => addToCart(item)}
                  >
                    Tambah
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="category-title">Aneka Jus</div>
        <div className="menu-grid">
          {menuData.Juice.map((item) => (
            <div className="menu-card" key={item.name}>
              <img src={item.img} alt={item.name} className="menu-img" />
              <div className="menu-content">
                <h3 className="menu-title">{item.name}</h3>
                <p className="menu-desc">{item.desc}</p>
                <div className="menu-footer">
                  <span className="menu-price">Rp {item.price.toLocaleString('id-ID')}</span>
                  <button
                    type="button"
                    className="btn btn-accent add-to-cart"
                    onClick={() => addToCart(item)}
                  >
                    Tambah
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="booking" className="booking-section">
        <div className="container">
          <h2 className="section-title">Booking Meja</h2>
          <div className="booking-container">
            <form onSubmit={handleBookingSubmit}>
              <div className="form-group">
                <label htmlFor="name">Nama</label>
                <input
                  type="text"
                  id="name"
                  className="form-control"
                  placeholder="Masukkan nama Anda"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="date">Tanggal</label>
                <input type="date" id="date" className="form-control" required />
              </div>
              <div className="form-group">
                <label htmlFor="guests">Jumlah Orang</label>
                <input
                  type="number"
                  id="guests"
                  className="form-control"
                  min="1"
                  max="20"
                  placeholder="Masukkan jumlah tamu"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="time">Waktu</label>
                <input type="time" id="time" className="form-control" required />
              </div>
              <div className="form-group">
                <label htmlFor="note">Catatan</label>
                <textarea
                  id="note"
                  className="form-control"
                  rows={4}
                  placeholder="Tambahkan catatan khusus"
                />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: 12, fontSize: '1rem' }}>
                Konfirmasi Booking
              </button>
            </form>
          </div>
        </div>
      </section>

      <div
        className={`modal-overlay ${isCartOpen ? 'active' : ''}`}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setIsCartOpen(false);
          }
        }}
      >
        <div className="cart-sidebar">
          <div className="cart-header">
            <h3>Keranjang Anda</h3>
            <button type="button" className="close-cart" onClick={() => setIsCartOpen(false)}>
              &times;
            </button>
          </div>
          <div className="cart-body">
            {cart.length ? (
              cart.map((item, index) => (
                <div className="cart-item" key={`${item.name}-${index}`}>
                  <div className="item-info">
                    <h4>{item.name}</h4>
                    <p>Rp {item.price.toLocaleString('id-ID')}</p>
                  </div>
                  <button type="button" className="remove-item" onClick={() => removeFromCart(index)}>
                    ×
                  </button>
                </div>
              ))
            ) : (
              <p>Keranjang Anda masih kosong.</p>
            )}
          </div>
          <div className="cart-footer">
            <div className="cart-total">
              <span>Total</span>
              <span>Rp {total.toLocaleString('id-ID')}</span>
            </div>
            <button type="button" className="btn btn-primary checkout-btn">
              Checkout
            </button>
          </div>
        </div>
      </div>

      <footer>
        <div className="container">
          <div className="footer-content">
            <div className="footer-section" id="about">
              <h3>Srawung Roso</h3>
              <p>Resto & Cafe di Magelang, menyajikan hidangan lokal dengan sentuhan modern.</p>
            </div>
            <div className="footer-section">
              <h3>Tautan</h3>
              <div className="footer-links">
                <a href="#menu">Menu</a>
                <a href="#booking">Booking</a>
                <a href="app/page2">Tentang</a>
              </div>
            </div>
            <div className="footer-section" id="contact">
              <h3>Kontak</h3>
              <div className="footer-links">
                <a href="https://wa.me/6282164587347">+62 821-6458-7347</a>
                <a href="https://www.instagram.com/direct/t/17843504451535881/">@srawungrosoresto</a>
                <a href="https://www.google.com/maps/dir//Srawung+Roso+Resto,+Jalan+Blabak+-+Ketep+Km.+8,+Ngentak,+Sawangan,+Kec.+Sawangan,+Kabupaten+Magelang,+Jawa+Tengah+56481/@-7.678976,110.4381255,3452m/data=!3m1!1e3!4m8!4m7!1m0!1m5!1m1!1s0x2e7a8963439070d1:0x4a10411be1674c7a!2m2!1d110.3254235!2d-7.5402344?entry=ttu&g_ep=EgoyMDI2MDUyMC4wIKXMDSoASAFQAw%3D%3D">Jalan Blabak - Ketep Km. 8, Ngentak, Sawangan, Kec. Sawangan, Kabupaten Magelang</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 Srawung Roso. Semua hak dilindungi.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}

<main className="min-h-screen" style={{ background: 'var(--page2-bg)' }}></main>
