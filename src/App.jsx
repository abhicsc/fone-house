import { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation, useSearchParams } from "react-router-dom";

const STORE_WHATSAPP = "917004923551";

const catalogProducts = [
  {
    id: 1,
    name: "Apple iPhone 15 Pro",
    category: "iphones",
    specs: "256GB • Natural Titanium • 94% Battery",
    price: "₹74,999",
    mrp: "₹1,34,900",
    badge: "Mint Condition",
    warranty: "6 Months Store Warranty",
    icon: "fa-brands fa-apple",
    color: "from-amber-500/20 to-yellow-600/5",
    description: "Flawless Natural Titanium iPhone 15 Pro with original box, USB-C braided cable, and verified non-opened sealed display.",
  },
  {
    id: 2,
    name: "Apple iPhone 14",
    category: "iphones",
    specs: "128GB • Midnight Black • 91% Battery",
    price: "₹38,499",
    mrp: "₹69,900",
    badge: "Certified Pre-Owned",
    warranty: "3 Months Store Warranty",
    icon: "fa-brands fa-apple",
    color: "from-slate-500/20 to-zinc-800/10",
    description: "100% genuine Indian unit with bill and box. True Tone, Face ID, and dual cameras tested on 32 checkpoints.",
  },
  {
    id: 3,
    name: "Samsung Galaxy S24 Ultra 5G",
    category: "android",
    specs: "12GB RAM / 256GB • Titanium Gray",
    price: "₹72,500",
    mrp: "₹1,29,999",
    badge: "Mint Condition",
    warranty: "6 Months Warranty",
    icon: "fa-brands fa-android",
    color: "from-yellow-500/20 to-amber-700/10",
    description: "Snapdragon 8 Gen 3 powerhouse with built-in S-Pen, 200MP quad camera, and scratch-free AMOLED display.",
  },
  {
    id: 4,
    name: "OnePlus 12 5G",
    category: "android",
    specs: "16GB RAM / 512GB • Flowy Emerald",
    price: "₹42,999",
    mrp: "₹69,999",
    badge: "Warranty Included",
    warranty: "4 Months Store Warranty",
    icon: "fa-brands fa-android",
    color: "from-emerald-500/20 to-teal-900/10",
    description: "Includes original 100W SUPERVOOC charger and box. Ultra-smooth 120Hz ProXDR display with Hasselblad cameras.",
  },
  {
    id: 5,
    name: "Apple MacBook Air M2",
    category: "laptops",
    specs: "8GB Unified / 256GB SSD • Midnight",
    price: "₹61,999",
    mrp: "₹99,900",
    badge: "Mint Condition",
    warranty: "6 Months Store Warranty",
    icon: "fa-solid fa-laptop",
    color: "from-amber-400/20 to-stone-900/10",
    description: "Only 48 battery charge cycles! Super-slim Liquid Retina 13.6-inch display with original MagSafe 3 charger.",
  },
  {
    id: 6,
    name: "Dell Latitude 7420 Business",
    category: "laptops",
    specs: "Core i7 11th Gen • 16GB RAM / 512GB NVMe",
    price: "₹31,500",
    mrp: "₹1,15,000",
    badge: "Certified Pre-Owned",
    warranty: "3 Months Store Warranty",
    icon: "fa-solid fa-laptop-code",
    color: "from-blue-500/20 to-slate-900/10",
    description: "Carbon-fiber enterprise ultrabook with backlit keyboard, Full HD anti-glare screen, and fresh Windows 11 Pro.",
  },
  {
    id: 7,
    name: "Apple Watch Ultra (49mm)",
    category: "accessories",
    specs: "GPS + Cellular • Titanium Case • Alpine Loop",
    price: "₹39,999",
    mrp: "₹89,900",
    badge: "Mint Condition",
    warranty: "3 Months Warranty",
    icon: "fa-solid fa-clock",
    color: "from-orange-500/20 to-amber-900/10",
    description: "96% battery health, aerospace-grade titanium casing, sapphire crystal glass, with original magnetic fast charger.",
  },
  {
    id: 8,
    name: "Apple AirPods Pro (2nd Gen)",
    category: "accessories",
    specs: "MagSafe USB-C Case • Active Noise Cancellation",
    price: "₹12,999",
    mrp: "₹24,900",
    badge: "Certified Pre-Owned",
    warranty: "2 Months Warranty",
    icon: "fa-solid fa-headphones",
    color: "from-yellow-500/20 to-neutral-900/10",
    description: "Serial-verified genuine AirPods Pro 2 with fresh ear tips, sanitized charging case, and rich Spatial Audio.",
  },
];

const exchangeDatabase = {
  iphone: [
    { name: "Apple iPhone 15 Pro Max (256GB)", base: 68000 },
    { name: "Apple iPhone 15 Pro (128GB)", base: 56000 },
    { name: "Apple iPhone 15 (128GB)", base: 39000 },
    { name: "Apple iPhone 14 Pro (128GB)", base: 43000 },
    { name: "Apple iPhone 14 (128GB)", base: 27000 },
    { name: "Apple iPhone 13 (128GB)", base: 21500 },
    { name: "Apple iPhone 12 (128GB)", base: 14500 },
  ],
  android: [
    { name: "Samsung Galaxy S24 Ultra (256GB)", base: 55000 },
    { name: "Samsung Galaxy S23 Ultra (256GB)", base: 41000 },
    { name: "Samsung Galaxy S23 5G (128GB)", base: 24500 },
    { name: "OnePlus 12 5G (256GB)", base: 31000 },
    { name: "OnePlus 11R 5G (128GB)", base: 17500 },
    { name: "Google Pixel 8 (128GB)", base: 26000 },
    { name: "Vivo X100 / Oppo Reno Series", base: 22000 },
  ],
  laptop: [
    { name: "Apple MacBook Air M2 (8GB/256GB)", base: 45000 },
    { name: "Apple MacBook Air M1 (8GB/256GB)", base: 31000 },
    { name: "Apple MacBook Pro M1/M2 (16GB/512GB)", base: 54000 },
    { name: "Dell Latitude / XPS Core i7 (16GB)", base: 23000 },
    { name: "HP EliteBook / Pavilion Core i5 11th+ Gen", base: 18500 },
    { name: "ASUS ROG / Lenovo Legion RTX Gaming", base: 34000 },
  ],
};

const navLinkClass = ({ isActive }) =>
  `transition-colors ${isActive ? "text-gold-bright" : "text-gray-200 hover:text-gold-bright"}`;

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="bg-gradient-to-r from-[#1A1A1A] via-[#262010] to-[#1A1A1A] border-b border-gold/30 text-xs sm:text-sm py-2 px-4 text-center">
        <span className="text-gold-bright font-semibold tracking-wide uppercase">
          <i className="fa-solid fa-shield-halved mr-1.5" aria-hidden="true"></i>
          100% Certified Pre-Owned Mobiles & Laptops • Instant Exchange & Easy EMI Available
        </span>
      </div>
      <header className="sticky top-0 z-40 bg-[#111111]/95 backdrop-blur-md border-b border-gold/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between min-h-20 py-3 gap-3">
            <Link to="/" onClick={closeMenu} className="font-heading font-black text-xl sm:text-2xl tracking-wider leading-none text-white">
              FONE <span className="gold-gradient-text">HOUSE</span>
              <span className="block text-[10px] sm:text-xs text-gold/90 font-semibold tracking-[0.2em] uppercase mt-1">Mobile & Laptop Shop</span>
            </Link>
            <nav aria-label="Main navigation" className={`${menuOpen ? "flex" : "hidden"} md:flex flex-col md:flex-row md:items-center gap-2 md:gap-6 absolute md:static top-full left-0 right-0 bg-[#161616] md:bg-transparent border-b md:border-0 border-gold/30 p-4 md:p-0 text-sm font-medium`}>
              <NavLink to="/" end onClick={closeMenu} className={navLinkClass}>Home</NavLink>
              <NavLink to="/catalog" onClick={closeMenu} className={navLinkClass}>Catalog</NavLink>
              <NavLink to="/exchange" onClick={closeMenu} className={navLinkClass}>Exchange Estimator</NavLink>
              <NavLink to="/contact" onClick={closeMenu} className={navLinkClass}>Contact</NavLink>
            </nav>
            <div className="flex items-center gap-2">
              <Link to="/contact" className="gold-gradient-bg text-black font-heading font-bold text-xs sm:text-sm px-3 sm:px-4 py-2.5 rounded-xl shadow-lg shadow-gold/20 hover:brightness-110">
                <i className="fa-solid fa-calendar-check mr-1.5" aria-hidden="true"></i> Inquiry
              </Link>
              <button type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} className="md:hidden p-2.5 rounded-xl bg-carddark border border-gold/30 text-gold-bright">
                <i className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"} text-lg`} aria-hidden="true"></i>
              </button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0B0B0B] border-t border-gold/25 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div>
          <span className="font-heading font-black text-lg text-white">FONE <span className="gold-gradient-text">HOUSE</span></span>
          <span className="text-xs text-gray-400 block sm:inline sm:ml-3">• Your Mobile & Laptop Partner</span>
        </div>
        <nav aria-label="Footer navigation" className="flex gap-4 text-xs text-gray-400">
          <Link to="/catalog" className="hover:text-gold-bright">Catalog</Link>
          <Link to="/exchange" className="hover:text-gold-bright">Exchange</Link>
          <Link to="/contact" className="hover:text-gold-bright">Contact</Link>
        </nav>
        <p className="text-xs text-gray-500">© {new Date().getFullYear()} FONE HOUSE. Made by Abhijeet.</p>
      </div>
    </footer>
  );
}

function FloatingWhatsApp() {
  const text = "Hello FONE HOUSE! I am visiting your website and want to check available devices.";
  return (
    <a href={`https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-[#25D366] text-black shadow-2xl flex items-center justify-center text-2xl hover:scale-110 transition-transform">
      <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>
    </a>
  );
}

function HomePage() {
  const categories = [
    { title: "Pre-Owned iPhones", copy: "Certified iPhones with verified battery health", icon: "fa-brands fa-apple", filter: "iphones", price: "Starting ₹26,999" },
    { title: "Android Flagships", copy: "Samsung, OnePlus & Pixel certified devices", icon: "fa-brands fa-android", filter: "android", price: "Starting ₹14,499" },
    { title: "Laptops & MacBooks", copy: "Apple, Dell, HP and gaming laptops", icon: "fa-solid fa-laptop", filter: "laptops", price: "Starting ₹22,500" },
    { title: "Watch & Audio", copy: "Smartwatches, AirPods and earbuds", icon: "fa-solid fa-headphones", filter: "accessories", price: "Starting ₹4,999" },
  ];

  return (
    <main>
      <section className="relative luxury-pattern pt-10 pb-16 sm:pt-16 sm:pb-24 border-b border-gold/20 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=1800&q=85"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-45 lg:left-auto lg:w-[58%] lg:opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#111111]/90 via-[#111111]/70 to-[#111111]/45 lg:bg-gradient-to-r lg:from-[#111111]/95 lg:via-[#111111]/60 lg:to-[#111111]/15"></div>
        <div className="absolute -top-24 -left-24 w-80 h-80 bg-gold/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="rounded-3xl border-2 border-gold/40 bg-gradient-to-b from-[#181818]/55 to-[#101010]/65 p-6 sm:p-10 lg:p-12 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/15 border border-gold/40 text-gold-bright text-xs font-bold tracking-widest uppercase mb-5">
                  <span className="w-2 h-2 rounded-full bg-gold-bright animate-pulse"></span> Your Mobile & Laptop Partner
                </div>
                <h1 className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.1] uppercase">
                  <span className="text-white block">FONE <span className="gold-gradient-text">HOUSE</span></span>
                  <span className="text-lg sm:text-2xl lg:text-3xl font-extrabold text-gray-200 tracking-wide block mt-2">MOBILE & LAPTOP SHOP</span>
                </h1>
                <p className="mt-5 text-base sm:text-lg text-gold-light/90 font-medium max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                  Certified pre-owned iPhones, Android mobiles, laptops, and accessories at competitive prices.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                  <Link to="/catalog" className="w-full sm:w-auto text-center gold-gradient-bg text-black font-heading font-extrabold px-7 py-3.5 rounded-xl shadow-lg shadow-gold/25 hover:brightness-110">Explore Certified Stock <i className="fa-solid fa-arrow-right ml-2" aria-hidden="true"></i></Link>
                  <Link to="/exchange" className="w-full sm:w-auto text-center border-2 border-gold text-gold-bright font-heading font-bold px-7 py-3.5 rounded-xl hover:bg-gold/10"><i className="fa-solid fa-calculator mr-2" aria-hidden="true"></i> Check Exchange Value</Link>
                </div>
              </div>
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {categories.map(category => (
                  <Link key={category.filter} to={`/catalog?category=${category.filter}`} className="bg-[#1C1C1C]/75 backdrop-blur-sm p-5 rounded-2xl gold-border-glow transition-all group">
                    <div className="w-12 h-12 rounded-xl bg-gold/15 border border-gold/30 flex items-center justify-center text-gold-bright text-2xl mb-4 group-hover:scale-110 transition-transform"><i className={category.icon} aria-hidden="true"></i></div>
                    <h2 className="font-heading font-bold text-white">{category.title}</h2>
                    <p className="text-xs text-gray-400 mt-1">{category.copy}</p>
                    <span className="inline-block mt-3 text-xs font-bold text-gold-bright">{category.price} →</span>
                  </Link>
                ))}
              </div>
            </div>
            <div className="mt-10 pt-6 border-t border-gold/30 flex flex-wrap justify-center gap-5 text-xs text-gray-300 font-medium">
              <span><i className="fa-solid fa-circle-check text-gold-bright mr-1"></i> 32-Point Quality Check</span>
              <span><i className="fa-solid fa-circle-check text-gold-bright mr-1"></i> Valid GST Bill</span>
              <span><i className="fa-solid fa-circle-check text-gold-bright mr-1"></i> Up to 6 Months Store Warranty</span>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-gold-bright font-bold text-xs tracking-[0.2em] uppercase">Our Core Expertise</span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-white mt-1">WHY CHOOSE <span className="gold-gradient-text">FONE HOUSE?</span></h2>
            <p className="text-gray-400 mt-2">Your destination for certified second-hand electronics with clear, helpful service.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {[
              { title: "Mobiles", subtitle: "Certified iPhones & Androids", icon: "fa-solid fa-mobile-screen", body: "Each smartphone receives a 32-point hardware and display diagnostic, including battery health and IMEI checks." },
              { title: "Exchange", subtitle: "Trade in your current device", icon: "fa-solid fa-repeat", body: "Get an estimate for your old phone or laptop and discuss an upgrade with the Fone House team.", link: "/exchange" },
              { title: "Laptops", subtitle: "Business, MacBook & gaming", icon: "fa-solid fa-laptop", body: "Browse pre-owned MacBooks and a selection of business and gaming laptops.", link: "/catalog?category=laptops" },
            ].map(item => (
              <article key={item.title} className="bg-carddark rounded-3xl p-8 gold-border-glow">
                <div className="w-16 h-16 rounded-2xl bg-gold/15 border border-gold/40 flex items-center justify-center text-gold-bright text-3xl mb-6"><i className={item.icon} aria-hidden="true"></i></div>
                <h3 className="font-heading font-extrabold text-xl text-white uppercase">{item.title}</h3>
                <p className="text-gold-bright text-xs font-semibold uppercase tracking-wider mt-1">{item.subtitle}</p>
                <p className="text-gray-400 text-sm mt-4 leading-relaxed">{item.body}</p>
                {item.link && <Link to={item.link} className="inline-block mt-4 text-sm font-semibold text-gold-bright hover:underline">Learn more →</Link>}
              </article>
            ))}
          </div>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              ["fa-solid fa-credit-card", "Easy EMI Options", "Bajaj, HDFC & Credit Card EMI"],
              ["fa-solid fa-award", "Store Warranty", "Up to 6 Months Assured Coverage"],
              ["fa-solid fa-file-invoice", "Original Bill", "Verified ownership & GST invoice"],
              ["fa-solid fa-screwdriver-wrench", "32-Point QC", "Tested battery, camera & display"],
            ].map(([icon, title, copy]) => (
              <div key={title} className="bg-[#181818] border border-gold/25 rounded-2xl p-5 flex items-center gap-4">
                <i className={`${icon} text-2xl text-gold-bright`} aria-hidden="true"></i>
                <div><h3 className="font-heading font-bold text-sm text-white">{title}</h3><p className="text-xs text-gray-400">{copy}</p></div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/contact" className="inline-block gold-gradient-bg text-black font-heading font-bold px-6 py-3 rounded-xl">Visit or Contact the Store</Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function ProductCard({ product }) {
  const message = `Hello FONE HOUSE! I'm interested in ${product.name} (${product.specs}) listed at ${product.price}. Is it available?`;
  return (
    <article className="bg-carddark rounded-2xl gold-border-glow overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1">
      <div>
        <div className={`relative h-44 bg-gradient-to-br ${product.color} bg-[#181818] border-b border-gold/20 flex items-center justify-center p-6`}>
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-black/80 border border-gold/40 text-gold-bright text-[10px] font-bold uppercase tracking-wider">{product.badge}</span>
          <div className="w-20 h-20 rounded-2xl bg-[#111111]/90 border border-gold/40 flex items-center justify-center text-4xl text-gold-bright shadow-lg"><i className={product.icon} aria-hidden="true"></i></div>
        </div>
        <div className="p-5">
          <p className="text-[11px] text-emerald-400 font-semibold mb-1"><i className="fa-solid fa-shield-halved mr-1" aria-hidden="true"></i>{product.warranty}</p>
          <h2 className="font-heading font-bold text-lg text-white leading-snug">{product.name}</h2>
          <p className="text-xs text-gray-400 mt-1.5">{product.specs}</p>
          <div className="mt-4 flex items-baseline gap-2.5"><span className="font-heading font-black text-2xl gold-gradient-text">{product.price}</span><span className="text-xs text-gray-500 line-through">{product.mrp}</span></div>
          <details className="mt-3 text-sm text-gray-300">
            <summary className="cursor-pointer text-gold-bright font-semibold">Device details</summary>
            <p className="mt-2 leading-relaxed">{product.description}</p>
          </details>
        </div>
      </div>
      <div className="px-5 pb-5 pt-2">
        <a href={`https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className="block py-3 px-3 rounded-xl gold-gradient-bg text-black text-sm font-extrabold text-center hover:brightness-110">
          <i className="fa-brands fa-whatsapp mr-1.5" aria-hidden="true"></i> Ask about this device
        </a>
      </div>
    </article>
  );
}

const catalogFilters = [
  { value: "all", label: "All Devices", icon: null },
  { value: "iphones", label: "iPhones", icon: "fa-brands fa-apple" },
  { value: "android", label: "Android", icon: "fa-brands fa-android" },
  { value: "laptops", label: "Laptops", icon: "fa-solid fa-laptop" },
  { value: "accessories", label: "Accessories", icon: "fa-solid fa-headphones" },
];

function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedCategory = searchParams.get("category");
  const [category, setCategory] = useState(catalogFilters.some(filter => filter.value === requestedCategory) ? requestedCategory : "all");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const nextCategory = searchParams.get("category");
    if (catalogFilters.some(filter => filter.value === nextCategory)) setCategory(nextCategory);
  }, [searchParams]);

  const filteredProducts = catalogProducts.filter(product => {
    const matchesCategory = category === "all" || product.category === category;
    const searchable = `${product.name} ${product.specs} ${product.badge}`.toLowerCase();
    return matchesCategory && searchable.includes(query.trim().toLowerCase());
  });

  function chooseCategory(nextCategory) {
    setCategory(nextCategory);
    setSearchParams(nextCategory === "all" ? {} : { category: nextCategory });
  }

  return (
    <main className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-gold-bright font-bold text-xs tracking-[0.2em] uppercase">Live Store Inventory</span>
            <h1 className="font-heading font-black text-3xl sm:text-4xl text-white mt-1">CERTIFIED <span className="gold-gradient-text">DEVICE CATALOG</span></h1>
            <p className="text-gray-400 text-sm sm:text-base mt-2 max-w-xl">Browse our featured pre-owned devices. Contact us to confirm current availability.</p>
          </div>
          <label className="relative w-full md:w-72">
            <span className="sr-only">Search devices</span>
            <i className="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-gold/70 text-sm" aria-hidden="true"></i>
            <input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search iPhone, MacBook, S24..." className="w-full bg-carddark border border-gold/30 focus:border-gold-bright rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none" />
          </label>
        </div>
        <div className="flex flex-wrap gap-2.5 mb-8" aria-label="Filter devices">
          {catalogFilters.map(filter => (
            <button key={filter.value} type="button" onClick={() => chooseCategory(filter.value)} aria-pressed={category === filter.value} className={`filter-btn px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${category === filter.value ? "gold-gradient-bg text-black" : "bg-carddark text-gray-300 border border-gold/25 hover:border-gold"}`}>
              {filter.icon && <i className={`${filter.icon} mr-1.5`} aria-hidden="true"></i>}{filter.label}
            </button>
          ))}
        </div>
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" aria-live="polite">
            {filteredProducts.map(product => <ProductCard key={product.id} product={product} />)}
          </div>
        ) : (
          <div className="text-center py-14 bg-carddark rounded-2xl border border-gold/20">
            <i className="fa-solid fa-box-open text-4xl text-gold/60 mb-3" aria-hidden="true"></i>
            <h2 className="font-heading font-bold text-lg text-white">No matching devices found</h2>
            <p className="text-gray-400 text-sm mt-1">Try resetting your filters or ask us about other available stock.</p>
            <button type="button" onClick={() => { setQuery(""); chooseCategory("all"); }} className="mt-4 px-5 py-2 rounded-xl gold-gradient-bg text-black font-bold text-xs">Show All Stock</button>
          </div>
        )}
      </div>
    </main>
  );
}

function ExchangePage() {
  const [category, setCategory] = useState("iphone");
  const [modelIndex, setModelIndex] = useState(0);
  const [condition, setCondition] = useState(1);
  const [hasBox, setHasBox] = useState(true);
  const [hasBill, setHasBill] = useState(true);
  const models = exchangeDatabase[category];
  const model = models[modelIndex] ?? models[0];
  let estimate = Math.round((model.base * condition) / 100) * 100;
  if (hasBox) estimate += 1200;
  if (hasBill) estimate += 1500;
  const formattedEstimate = `₹${estimate.toLocaleString("en-IN")}`;
  const conditionLabel = condition === 1 ? "Flawless" : condition === 0.85 ? "Good" : "Minor Scratches";
  const extras = [hasBox ? "Box" : null, hasBill ? "GST Bill" : null].filter(Boolean).join(" & ") || "Device Only";
  const summary = `${model.name} • ${conditionLabel} • ${extras}`;
  const quoteMessage = `Hello FONE HOUSE! I checked my device exchange value on your website:\n\n• Device: ${summary}\n• Estimated Quote: ${formattedEstimate}\n\nI would like to visit the store / book an exchange inspection.`;

  function chooseCategory(value) {
    setCategory(value);
    setModelIndex(0);
  }

  return (
    <main className="py-16 sm:py-24 bg-[#151515] border-y border-gold/25">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-gold/15 border border-gold/30 text-gold-bright text-xs font-bold uppercase tracking-widest mb-3">Instant Upgrade Calculator</span>
          <h1 className="font-heading font-black text-3xl sm:text-4xl text-white">DEVICE <span className="gold-gradient-text">EXCHANGE ESTIMATOR</span></h1>
          <p className="text-gray-400 text-sm sm:text-base mt-2">Select your device and condition for an indicative trade-in estimate.</p>
        </div>
        <div className="bg-carddark rounded-3xl border border-gold/40 p-6 sm:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <fieldset>
                <legend className="block text-xs font-bold uppercase tracking-wider text-gold-bright mb-2">1. Select Device Category</legend>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    ["iphone", "iPhone", "fa-brands fa-apple"],
                    ["android", "Android", "fa-brands fa-android"],
                    ["laptop", "Laptop", "fa-solid fa-laptop"],
                  ].map(([value, label, icon]) => (
                    <button key={value} type="button" onClick={() => chooseCategory(value)} aria-pressed={category === value} className={`ex-type-btn py-3 px-2 rounded-xl border font-bold text-xs sm:text-sm flex items-center justify-center gap-2 ${category === value ? "border-gold-bright bg-gold/20 text-white" : "border-gold/25 bg-[#141414] text-gray-300 hover:border-gold"}`}>
                      <i className={`${icon} text-gold-bright`} aria-hidden="true"></i>{label}
                    </button>
                  ))}
                </div>
              </fieldset>
              <div>
                <label htmlFor="exchangeModelSelect" className="block text-xs font-bold uppercase tracking-wider text-gold-bright mb-2">2. Select Brand & Model</label>
                <select id="exchangeModelSelect" value={modelIndex} onChange={event => setModelIndex(Number(event.target.value))} className="w-full bg-[#141414] border border-gold/35 focus:border-gold-bright rounded-xl px-4 py-3 text-sm text-white focus:outline-none">
                  {models.map((item, index) => <option value={index} key={item.name}>{item.name}</option>)}
                </select>
              </div>
              <fieldset>
                <legend className="block text-xs font-bold uppercase tracking-wider text-gold-bright mb-2">3. Device Condition</legend>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    ["1", "Flawless", "Like new, zero dents"],
                    ["0.85", "Good", "Light normal usage"],
                    ["0.68", "Minor Scratches", "Visible wear, fully working"],
                  ].map(([value, label, detail]) => (
                    <label className="cursor-pointer" key={value}>
                      <input type="radio" name="exCondition" value={value} checked={condition === Number(value)} onChange={() => setCondition(Number(value))} className="peer sr-only" />
                      <span className="block p-3 rounded-xl border border-gold/25 bg-[#141414] peer-checked:border-gold-bright peer-checked:bg-gold/15 transition-all">
                        <span className="block font-bold text-sm text-white">{label}</span><span className="text-[11px] text-gray-400">{detail}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend className="block text-xs font-bold uppercase tracking-wider text-gold-bright mb-2">4. Accessories & Proof of Purchase</legend>
                <div className="flex flex-wrap gap-3">
                  <label className="inline-flex items-center gap-2.5 cursor-pointer bg-[#141414] px-4 py-2.5 rounded-xl border border-gold/25">
                    <input type="checkbox" checked={hasBox} onChange={event => setHasBox(event.target.checked)} className="accent-[#D4AF37] w-4 h-4" />
                    <span className="text-sm text-gray-200 font-medium">Original Box & Charger (+₹1,200)</span>
                  </label>
                  <label className="inline-flex items-center gap-2.5 cursor-pointer bg-[#141414] px-4 py-2.5 rounded-xl border border-gold/25">
                    <input type="checkbox" checked={hasBill} onChange={event => setHasBill(event.target.checked)} className="accent-[#D4AF37] w-4 h-4" />
                    <span className="text-sm text-gray-200 font-medium">Valid GST Bill (+₹1,500)</span>
                  </label>
                </div>
              </fieldset>
            </div>
            <aside className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#231E10] via-[#171717] to-[#111111] border-2 border-gold/60 p-6 sm:p-8 text-center shadow-xl">
              <div className="w-14 h-14 mx-auto rounded-2xl gold-gradient-bg text-black flex items-center justify-center text-2xl mb-4"><i className="fa-solid fa-arrows-rotate" aria-hidden="true"></i></div>
              <p className="text-xs uppercase tracking-widest text-gold-light font-bold">Estimated Exchange Value</p>
              <div aria-live="polite" className="font-heading font-black text-4xl sm:text-5xl gold-gradient-text my-3">{formattedEstimate}</div>
              <p className="text-xs text-gray-300 mb-6">{summary}</p>
              <a href={`https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(quoteMessage)}`} target="_blank" rel="noopener noreferrer" className="w-full gold-gradient-bg text-black font-heading font-extrabold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2">
                <i className="fa-brands fa-whatsapp text-lg" aria-hidden="true"></i> Claim This Quote Now
              </a>
              <p className="text-[11px] text-gray-400 mt-3">Estimate only; final value is confirmed after an in-store inspection.</p>
            </aside>
          </div>
        </div>
      </div>
    </main>
  );
}

function ContactPage() {
  const [toastVisible, setToastVisible] = useState(false);
  const [whatsAppUrl, setWhatsAppUrl] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name").trim();
    const phone = formData.get("phone").trim();
    const interest = formData.get("interest");
    const model = formData.get("model").trim() || "Any available";
    const details = formData.get("message").trim();
    const message = `Hello FONE HOUSE!\nName: ${name}\nPhone: ${phone}\nInterest: ${interest}\nModel/Budget: ${model}${details ? `\nMessage: ${details}` : ""}`;
    const url = `https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(message)}`;
    setWhatsAppUrl(url);
    setToastVisible(true);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <main className="py-16 sm:py-20 bg-[#151515] border-t border-gold/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <section className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-gold-bright font-bold text-xs tracking-[0.2em] uppercase">Visit Our Showroom</span>
              <h1 className="font-heading font-black text-3xl text-white mt-1">GET IN <span className="gold-gradient-text">TOUCH</span></h1>
              <p className="text-gray-400 text-sm mt-2">Experience devices hands-on before you buy or discuss an exchange in store.</p>
            </div>
            <div className="bg-carddark rounded-2xl p-6 border border-gold/30 space-y-5">
              <div className="flex items-start gap-4">
                <i className="fa-solid fa-location-dot text-gold-bright text-xl mt-1" aria-hidden="true"></i>
                <div><h2 className="font-heading font-bold text-white text-sm">Store Address</h2><p className="text-gray-300 text-sm mt-1">FONE HOUSE — Mobile & Laptop Shop<br />Sahu Market, Sasaram, Rohtas, Bihar - 821115</p><a href="https://maps.google.com/?q=Sahu+Market,+Sasaram,+Rohtas,+Bihar+821115" target="_blank" rel="noopener noreferrer" className="inline-block mt-2 text-xs font-bold text-gold-bright hover:underline">Open in Maps →</a></div>
              </div>
              <div className="flex items-start gap-4">
                <i className="fa-solid fa-clock text-gold-bright text-xl mt-1" aria-hidden="true"></i>
                <div><h2 className="font-heading font-bold text-white text-sm">Opening Hours</h2><p className="text-gray-300 text-sm mt-1">Monday – Sunday: 10:00 AM – 9:00 PM<br /><span className="text-gold-bright text-xs font-semibold">Open All 7 Days</span></p></div>
              </div>
              <div className="flex items-start gap-4">
                <i className="fa-solid fa-phone-volume text-gold-bright text-xl mt-1" aria-hidden="true"></i>
                <div><h2 className="font-heading font-bold text-white text-sm">Call & WhatsApp</h2><a href="tel:+917004923551" className="block text-gray-300 text-sm mt-1">+91 70049 23551</a><a href={`https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent("Hello FONE HOUSE! I want to inquire about a mobile or laptop.")}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-2 text-xs font-bold text-emerald-400 hover:text-emerald-300"><i className="fa-brands fa-whatsapp text-base" aria-hidden="true"></i> Chat on WhatsApp</a></div>
              </div>
            </div>
          </section>
          <section className="lg:col-span-7">
            <div className="bg-carddark rounded-3xl p-6 sm:p-8 border border-gold/35">
              <h2 className="font-heading font-bold text-xl text-white mb-1">Request a Callback or Reserve a Device</h2>
              <p className="text-sm text-gray-400 mb-6">Your details will be added to a WhatsApp message. Review it there and tap Send to contact the store.</p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div><label htmlFor="custName" className="block text-xs font-semibold text-gray-300 mb-1.5">Your Full Name *</label><input id="custName" name="name" type="text" required autoComplete="name" placeholder="e.g. Rahul Sharma" className="w-full bg-[#141414] border border-gold/30 focus:border-gold-bright rounded-xl px-4 py-3 text-sm text-white focus:outline-none" /></div>
                  <div><label htmlFor="custPhone" className="block text-xs font-semibold text-gray-300 mb-1.5">Mobile / WhatsApp Number *</label><input id="custPhone" name="phone" type="tel" required autoComplete="tel" placeholder="e.g. +91 XXXXX XXXXX" className="w-full bg-[#141414] border border-gold/30 focus:border-gold-bright rounded-xl px-4 py-3 text-sm text-white focus:outline-none" /></div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div><label htmlFor="custInterest" className="block text-xs font-semibold text-gray-300 mb-1.5">Interest Type</label><select id="custInterest" name="interest" className="w-full bg-[#141414] border border-gold/30 focus:border-gold-bright rounded-xl px-4 py-3 text-sm text-white focus:outline-none"><option>Buy Certified iPhone</option><option>Buy Android Smartphone</option><option>Buy Pre-Owned Laptop / MacBook</option><option>Sell / Exchange My Device</option><option>Smartwatch & Audio Accessories</option></select></div>
                  <div><label htmlFor="custModel" className="block text-xs font-semibold text-gray-300 mb-1.5">Preferred Budget / Model</label><input id="custModel" name="model" type="text" placeholder="e.g. iPhone 14 Pro / ₹45,000" className="w-full bg-[#141414] border border-gold/30 focus:border-gold-bright rounded-xl px-4 py-3 text-sm text-white focus:outline-none" /></div>
                </div>
                <div><label htmlFor="custMessage" className="block text-xs font-semibold text-gray-300 mb-1.5">Message (Optional)</label><textarea id="custMessage" name="message" rows="3" placeholder="Any specific storage, color, or exchange details..." className="w-full bg-[#141414] border border-gold/30 focus:border-gold-bright rounded-xl px-4 py-3 text-sm text-white focus:outline-none"></textarea></div>
                <button type="submit" className="w-full sm:w-auto gold-gradient-bg text-black font-heading font-extrabold py-3.5 px-6 rounded-xl shadow-lg hover:brightness-110"><i className="fa-brands fa-whatsapp mr-2" aria-hidden="true"></i> Continue to WhatsApp</button>
              </form>
            </div>
          </section>
        </div>
      </div>
      {toastVisible && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-[calc(100vw-2rem)] flex flex-wrap items-center gap-3 bg-[#1E1E1E] border border-gold-bright text-white px-5 py-3.5 rounded-2xl shadow-2xl text-sm font-medium">
          <i className="fa-brands fa-whatsapp text-[#25D366] text-lg" aria-hidden="true"></i>
          <span role="status" aria-live="polite">Review your WhatsApp message and tap Send. If it didn't open, use the link.</span>
          <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="text-gold-bright underline underline-offset-2 whitespace-nowrap">Open WhatsApp</a>
          <button type="button" onClick={() => setToastVisible(false)} aria-label="Dismiss notification" className="text-gray-400 hover:text-white"><i className="fa-solid fa-xmark" aria-hidden="true"></i></button>
        </div>
      )}
    </main>
  );
}

function AppRoutes() {
  const location = useLocation();

  useEffect(() => {
    const titles = {
      "/": "FONE HOUSE | Mobile & Laptop Shop",
      "/catalog": "Device Catalog | FONE HOUSE",
      "/exchange": "Exchange Estimator | FONE HOUSE",
      "/contact": "Contact FONE HOUSE | Sasaram",
    };
    document.title = titles[location.pathname] ?? titles["/"];
  }, [location.pathname]);

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/catalog" element={<CatalogPage />} />
      <Route path="/exchange" element={<ExchangePage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="*" element={<HomePage />} />
    </Routes>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#111111] text-gray-100 font-sans antialiased selection:bg-gold selection:text-black overflow-x-hidden">
      <Header />
      <AppRoutes />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
