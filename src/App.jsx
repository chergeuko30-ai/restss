import { useState, useEffect } from "react";
import { UtensilsCrossed, Clock, Phone, MapPin, Star, Leaf, ChefHat, Heart, Menu, X } from "lucide-react";

/* ─── REAL PHOTO IMPORTS ─────────────────────────────── */
import interior1 from "/interior1.png"; // зал с жёлтой стеной и арт-муралом с рыбой
import interior2 from "/interior2.png"; // диванная зона с бронзовыми лампами
import interior3 from "/interior3.png"; // кирпичный зал с панорамными окнами
import interior4 from "/interior4.png"; // светлый зал с красными креслами и люстрой
import food1 from "/food1.png";         // каша с креветками и тыквой
import food2 from "/food2.png";         // тартар из говядины с тостами

/* ─── COLORS ─────────────────────────────────────────── */
const C = {
  gold:     "#C8A45A",
  goldLt:   "#E8C97A",
  dark:     "#1A1410",
  darkBr:   "#2C1F12",
  warmBg:   "#F5EFE4",
  cream:    "#FAF6EE",
  text:     "#3A2D1E",
  muted:    "#7A6A55",
};

/* ─── MENU DATA ──────────────────────────────────────── */
const MENU = {
  "Закуски": [
    { name:"Брускетта с ростбифом",      desc:"чесноком конфи и вялеными томатами, 120г",                      price:"420₽" },
    { name:"Запечённый Бри",             desc:"с клюквенным соусом и гренками, 200г",                          price:"690₽" },
    { name:"Утиный паштет",              desc:"с луковым джемом, 240г",                                         price:"490₽" },
    { name:"Страчателла",                desc:"с томатами черри и пряным соусом, 200г",                         price:"690₽" },
    { name:"Тартар из говядины",         desc:"с вялеными томатами, 140г",                                      price:"590₽", photo: food2 },
    { name:"Креветки",                   desc:"под соусом из маракуйи, 100г",                                   price:"650₽" },
    { name:"Гребешки",                   desc:"с манговым голландским соусом, 90г",                             price:"710₽" },
    { name:"Круассан с красной икрой",   desc:"со сливочным маслом, 100г",                                      price:"820₽" },
  ],
  "Салаты": [
    { name:"Салат с ростбифом",                   desc:"киноа и свежие овощи, 250г",                            price:"670₽" },
    { name:"Салат из свежих овощей",              desc:"160г",                                                   price:"420₽" },
    { name:"Салат с морепродуктами",              desc:"и брокколи, 180г",                                       price:"690₽" },
    { name:"Салат с прошутто",                    desc:"грушей в вине и козьим муссом, 150г",                    price:"820₽" },
    { name:"Тёплый салат с утиной грудкой",       desc:"вешенками и молодым картофелем, 250г",                   price:"750₽" },
    { name:"Салат с козьим сыром",                desc:"ягодами и печёными персиками, 160г",                     price:"590₽" },
  ],
  "Супы": [
    { name:"Тыквенный суп",          desc:"с кокосовыми сливками, 400г",                                        price:"440₽" },
    { name:"Тыквенный суп с крабом", desc:"420г",                                                               price:"890₽" },
    { name:"Куриный суп",            desc:"с орзо, овощами аль денте и песто, 370г",                            price:"390₽" },
    { name:"Рыбный суп",             desc:"с томатами, лососем, морепродуктами, 300г",                          price:"690₽" },
  ],
  "Основные блюда": [
    { name:"Утиная ножка",                desc:"с пюре из батата и пармезаном, 330г",                           price:"790₽" },
    { name:"Брискет из говядины",         desc:"с картофельным пюре и томатами, 350г",                          price:"690₽" },
    { name:"Стейк из мраморной говядины", desc:"с жареным картофелем, 200г",                                    price:"990₽" },
    { name:"Филе лосося",                 desc:"со шпинатом и голландским соусом, 210г",                        price:"990₽" },
    { name:"Утиная грудка",               desc:"с орзо и вешенками, 300г",                                      price:"750₽" },
    { name:"Медальоны из телятины",       desc:"с пюре из корня сельдерея, 300г",                               price:"750₽" },
    { name:"Тальятелле с морепродуктами", desc:"в томатном соусе, 350г",                                        price:"750₽" },
    { name:"Свиные рёбра",               desc:"с соусом барбекю, 350г",                                        price:"590₽" },
  ],
  "Завтраки": [
    { name:"Вафля Бенедикт",           desc:"2 яйца пашот, авокадо, томаты черри, голландский соус, 230г",     price:"450₽" },
    { name:"Вафля с медовым беконом",  desc:"сыр страчателла, груша в лимонном соке, 180г",                    price:"670₽" },
    { name:"Вафли 4 сыра",             desc:"с трюфельным маслом, 210г",                                       price:"570₽" },
    { name:"Каша гречневая с крабом",  desc:"страчателла и печёная тыква, 300г",                               price:"990₽", photo: food1 },
    { name:"Яичница / скрэмбл / омлет",desc:"из 3 яиц с хлебом, 200г",                                        price:"250₽" },
  ],
  "Десерты": [
    { name:"Мильфей с муссом",         desc:"из белого шоколада и ягодами, 130г",                              price:"430₽" },
    { name:"Крем-брюле",               desc:"с сезонными ягодами, 130г",                                       price:"430₽" },
    { name:"Вафля с бананом",          desc:"в карамели, шоколадном и ягодном соусе, 250г",                    price:"430₽" },
    { name:"Панна-котта с розой",      desc:"клубничным джемом, ягодами и миндалём, 120г",                     price:"430₽" },
    { name:"Мороженое",                desc:"50г",                                                              price:"130₽" },
  ],
  "Напитки": [
    { name:"Фильтр-кофе",              desc:"250мл",                                                            price:"190₽" },
    { name:"Капучино",                 desc:"200мл",                                                            price:"210₽" },
    { name:"Латте",                    desc:"250мл",                                                            price:"240₽" },
    { name:"Раф кофе",                 desc:"250мл",                                                            price:"340₽" },
    { name:"Бамбл кофе",               desc:"280мл",                                                            price:"440₽" },
    { name:"Горячий шоколад",          desc:"с апельсином, 120мл",                                             price:"350₽" },
    { name:"Чай Ассам / Эрл Грей",     desc:"В чашке / чайнике 340мл / 600мл",                                 price:"170₽ / 280₽" },
    { name:"Матча латте",              desc:"250мл",                                                            price:"290₽" },
  ],
};

/* ─── GALLERY CONFIG ─────────────────────────────────── */
const GALLERY = [
  { src: interior1, label: "Арт-зал",         span: 2 },
  { src: interior3, label: "Кирпичный зал",   span: 1 },
  { src: food1,     label: "Авторская каша",  span: 1 },
  { src: interior2, label: "Диванная зона",   span: 1 },
  { src: interior4, label: "Светлый зал",     span: 1 },
  { src: food2,     label: "Тартар из говядины", span: 1 },
];

/* ─── CARD PLACEHOLDER COLORS ───────────────────────── */
const TAB_COLORS = {
  "Закуски":        ["#5A3A20","#9A7048"],
  "Салаты":         ["#2D5A3D","#5A9A6A"],
  "Супы":           ["#7A5230","#C0905A"],
  "Основные блюда": ["#3A2A50","#7A6090"],
  "Завтраки":       ["#6A5A20","#B09050"],
  "Десерты":        ["#6A2A4A","#B06080"],
  "Напитки":        ["#204A6A","#5080A0"],
};

/* ═══════════════════════════════════════════════════════
   COMPONENT
═══════════════════════════════════════════════════════ */
export default function App() {
  const [activeTab, setActiveTab]     = useState("Закуски");
  const [mobileOpen, setMobileOpen]   = useState(false);
  const [scrolled, setScrolled]       = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  const NAV = [
    { l:"О нас",    id:"about"    },
    { l:"Меню",     id:"menu"     },
    { l:"Галерея",  id:"gallery"  },
    { l:"Контакты", id:"contacts" },
  ];

  /* ── styles ── */
  const S = {
    sansFamily: "'Lato', sans-serif",
    serifFamily: "'Playfair Display', Georgia, serif",
  };

  return (
    <div style={{ fontFamily: S.serifFamily, background: C.cream, color: C.text }}>

    {/* ─── GLOBAL STYLES ─── */}
    <style>{`
      .bistro { font-family: 'Playfair Display', Georgia, serif; }
      .sans   { font-family: 'Lato', sans-serif; }

      .nav-link {
        font-family: 'Lato', sans-serif;
        font-size: 11px; letter-spacing: .14em; text-transform: uppercase;
        color: ${C.muted}; cursor: pointer;
        border-bottom: 1px solid transparent;
        padding-bottom: 2px;
        transition: color .2s, border-color .2s;
      }
      .nav-link:hover { color: ${C.gold}; border-color: ${C.gold}; }

      .btn-primary {
        font-family: 'Lato', sans-serif;
        font-size: 11px; letter-spacing: .15em; text-transform: uppercase;
        background: ${C.gold}; color: #fff;
        padding: 13px 30px; border: none; cursor: pointer;
        transition: background .2s, transform .15s;
      }
      .btn-primary:hover { background: ${C.goldLt}; transform: translateY(-1px); }

      .btn-outline {
        font-family: 'Lato', sans-serif;
        font-size: 11px; letter-spacing: .15em; text-transform: uppercase;
        background: transparent; color: rgba(255,255,255,.7);
        padding: 12px 30px; border: 1px solid rgba(255,255,255,.35); cursor: pointer;
        transition: background .2s, color .2s, border-color .2s;
      }
      .btn-outline:hover { background: ${C.gold}; color: #fff; border-color: ${C.gold}; }

      .tab-btn {
        font-family: 'Lato', sans-serif;
        font-size: 11px; letter-spacing: .12em; text-transform: uppercase;
        padding: 10px 20px; white-space: nowrap;
        border: 1px solid ${C.gold}55; background: transparent; color: ${C.muted};
        cursor: pointer; transition: all .2s;
      }
      .tab-btn.active { background: ${C.gold}; color: #fff; border-color: ${C.gold}; }
      .tab-btn:hover:not(.active) { border-color: ${C.gold}; color: ${C.gold}; }

      .menu-card {
        background: #fff; border: 1px solid #e8ddd0;
        transition: transform .25s, box-shadow .25s;
        border-radius: 2px; overflow: hidden;
      }
      .menu-card:hover { transform: translateY(-4px); box-shadow: 0 12px 36px rgba(0,0,0,.10); }

      .gallery-item { overflow: hidden; position: relative; cursor: pointer; }
      .gallery-item img { width:100%; height:100%; object-fit:cover; transition: transform .55s ease; display:block; }
      .gallery-item:hover img { transform: scale(1.07); }
      .gallery-overlay {
        position: absolute; inset: 0;
        background: linear-gradient(to top, rgba(26,20,16,.65) 0%, transparent 55%);
        opacity: 0; transition: opacity .3s;
        display: flex; align-items: flex-end; padding: 20px;
      }
      .gallery-item:hover .gallery-overlay { opacity: 1; }

      .feature-card {
        text-align: center; padding: 44px 28px;
        border: 1px solid ${C.gold}22;
        background: rgba(255,255,255,.05);
        transition: transform .2s;
      }
      .feature-card:hover { transform: translateY(-4px); }

      @keyframes fadeUp {
        from { opacity:0; transform:translateY(28px); }
        to   { opacity:1; transform:translateY(0); }
      }
      .a0 { animation: fadeUp .9s ease both; }
      .a1 { animation: fadeUp .9s .15s ease both; }
      .a2 { animation: fadeUp .9s .30s ease both; }
      .a3 { animation: fadeUp .9s .50s ease both; }

      .tabs-row { overflow-x:auto; -webkit-overflow-scrolling:touch; scrollbar-width:none; }
      .tabs-row::-webkit-scrollbar { display:none; }

      @media (max-width:700px) {
        .two-col { grid-template-columns: 1fr !important; }
        .gal-grid { grid-template-columns: 1fr 1fr !important; }
      }
      @media (max-width:480px) {
        .gal-grid { grid-template-columns: 1fr !important; }
        .feat-grid { grid-template-columns: 1fr !important; }
      }
    `}</style>

    {/* ════ HEADER ════ */}
    <header style={{
      position:"fixed", top:0, left:0, right:0, zIndex:100,
      background: scrolled ? "rgba(250,246,238,.97)" : "transparent",
      borderBottom: scrolled ? `1px solid ${C.gold}33` : "none",
      backdropFilter: scrolled ? "blur(10px)" : "none",
      transition: "all .3s",
      padding: "14px 40px",
      display:"flex", alignItems:"center", justifyContent:"space-between",
    }}>
      <div onClick={() => go("hero")} style={{ cursor:"pointer" }}>
        <div className="bistro" style={{ fontSize:22, fontWeight:700, letterSpacing:".04em", color: scrolled ? C.dark : "#fff" }}>
          Julia <span style={{ color:C.gold }}>Child</span>
        </div>
        <div className="sans" style={{ fontSize:9, letterSpacing:".28em", textTransform:"uppercase", color:C.muted, marginTop:1 }}>Bistro</div>
      </div>

      {/* Desktop nav */}
      <nav style={{ display:"flex", gap:28, alignItems:"center" }}>
        {NAV.map(n => (
          <span key={n.id} className="nav-link"
            style={{ color: scrolled ? C.muted : "rgba(255,255,255,.65)" }}
            onClick={() => go(n.id)}>{n.l}</span>
        ))}
        <button className="btn-primary" onClick={() => go("contacts")} style={{ padding:"9px 20px", fontSize:10 }}>
          Забронировать стол
        </button>
      </nav>
    </header>

    {/* ════ HERO ════ */}
    <section id="hero" style={{ position:"relative", minHeight:"100vh", overflow:"hidden" }}>
      {/* Background photo — interior3: кирпичный зал с панорамными окнами */}
      <img src={interior3} alt="Зал бистро" style={{
        position:"absolute", inset:0, width:"100%", height:"100%",
        objectFit:"cover", objectPosition:"center",
      }} />
      <div style={{
        position:"absolute", inset:0,
        background:"linear-gradient(160deg, rgba(26,14,8,.82) 0%, rgba(26,14,8,.65) 50%, rgba(44,26,16,.75) 100%)",
      }} />

      {/* Decorative rings */}
      {[180,120].map((s,i) => (
        <div key={i} style={{
          position:"absolute", top:`${15+i*5}%`, left:`${8+i*2}%`,
          width:s, height:s, borderRadius:"50%",
          border:`1px solid ${C.gold}${i===0?"22":"16"}`, pointerEvents:"none",
        }} />
      ))}
      <div style={{
        position:"absolute", bottom:"18%", right:"6%",
        width:260, height:260, borderRadius:"50%",
        border:`1px solid ${C.gold}18`, pointerEvents:"none",
      }} />

      {/* Content */}
      <div style={{
        position:"relative", zIndex:1,
        minHeight:"100vh", display:"flex", flexDirection:"column",
        alignItems:"center", justifyContent:"center",
        textAlign:"center", padding:"140px 32px 80px",
      }}>
        <div className="a0 sans" style={{ fontSize:11, letterSpacing:".3em", textTransform:"uppercase", color:C.gold, marginBottom:20 }}>
          ✦ &nbsp;Санкт-Петербург, Гражданская ул., 27 &nbsp;✦
        </div>
        <h1 className="bistro a1" style={{ fontSize:"clamp(52px,10vw,96px)", fontWeight:700, color:"#fff", lineHeight:1.0, letterSpacing:"-.02em", marginBottom:8 }}>
          Julia Child
        </h1>
        <div className="bistro a1" style={{ fontSize:"clamp(13px,2vw,17px)", letterSpacing:".5em", color:C.gold, textTransform:"uppercase", marginBottom:28 }}>
          Bistro
        </div>
        <p className="sans a2" style={{ fontSize:"clamp(15px,2vw,18px)", color:"rgba(255,255,255,.72)", maxWidth:520, lineHeight:1.75, marginBottom:44, fontWeight:300 }}>
          Европейская и французская авторская кухня в атмосфере уюта и вдохновения.
          Место, где каждое блюдо — маленькое открытие.
        </p>
        <div className="a3" style={{ display:"flex", gap:16, flexWrap:"wrap", justifyContent:"center" }}>
          <button className="btn-primary" onClick={() => go("menu")}>Смотреть меню</button>
          <button className="btn-outline" onClick={() => go("about")}>О нас</button>
        </div>

        {/* Scroll indicator */}
        <div style={{ position:"absolute", bottom:32, left:"50%", transform:"translateX(-50%)" }}>
          <div style={{ width:1, height:52, background:`linear-gradient(to bottom, transparent, ${C.gold}99)`, margin:"0 auto" }} />
        </div>
      </div>
    </section>

    {/* ════ ABOUT ════ */}
    <section id="about" style={{ padding:"110px 40px", maxWidth:1200, margin:"0 auto" }}>
      <div className="two-col" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:72, alignItems:"center" }}>

        {/* Photo — interior2: диванная зона с бронзовыми лампами */}
        <div style={{ position:"relative" }}>
          <div style={{ borderRadius:2, overflow:"hidden", lineHeight:0 }}>
            <img src={interior2} alt="Уютная зона с бронзовыми лампами" style={{ width:"100%", height:560, objectFit:"cover", objectPosition:"center" }} />
          </div>
          {/* Floating badge */}
          <div style={{
            position:"absolute", bottom:-24, right:-24,
            background:C.gold, padding:"22px 28px",
            boxShadow:"0 8px 32px rgba(0,0,0,.18)",
          }}>
            <div className="bistro" style={{ color:"#fff", fontSize:34, fontWeight:700, lineHeight:1 }}>4.8</div>
            <div className="sans" style={{ color:"rgba(255,255,255,.85)", fontSize:9, letterSpacing:".12em", textTransform:"uppercase", marginTop:4 }}>
              Рейтинг · 1978 оценок
            </div>
          </div>
        </div>

        {/* Text */}
        <div>
          <span className="sans" style={{ fontSize:11, letterSpacing:".25em", textTransform:"uppercase", color:C.gold }}>О нас</span>
          <div style={{ display:"flex", alignItems:"center", gap:14, margin:"10px 0 28px" }}>
            <div style={{ flex:1, height:1, background:`${C.gold}44` }} />
          </div>
          <h2 className="bistro" style={{ fontSize:"clamp(28px,4vw,42px)", fontWeight:600, color:C.dark, lineHeight:1.2, marginBottom:24 }}>
            Место, рождённое<br /><em>из любви к кулинарии</em>
          </h2>
          <p className="sans" style={{ color:C.muted, lineHeight:1.85, marginBottom:18, fontSize:15, fontWeight:300 }}>
            Julia Child Bistro — уютное бистро в историческом здании Санкт-Петербурга. Название отсылает к легендарному шефу, сделавшей французскую кухню доступной и радостной для всех.
          </p>
          <p className="sans" style={{ color:C.muted, lineHeight:1.85, marginBottom:36, fontSize:15, fontWeight:300 }}>
            В меню — европейская и французская авторская кухня: от брискета из говядины до мильфея с белым шоколадом. Принимаем гостей с детьми и питомцами.
          </p>
          <div style={{ display:"flex", gap:36, flexWrap:"wrap" }}>
            {[
              { v:"1978+",    l:"оценок на Яндексе" },
              { v:"< 1000₽", l:"средний чек" },
              { v:"До 23:00", l:"ежедневно" },
            ].map(s => (
              <div key={s.v}>
                <div className="bistro" style={{ fontSize:26, fontWeight:700, color:C.dark }}>{s.v}</div>
                <div className="sans" style={{ fontSize:10, letterSpacing:".1em", textTransform:"uppercase", color:C.muted, marginTop:2 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* ════ MENU ════ */}
    <section id="menu" style={{ background:C.warmBg, padding:"110px 40px" }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>

        <div style={{ textAlign:"center", marginBottom:60 }}>
          <span className="sans" style={{ fontSize:11, letterSpacing:".25em", textTransform:"uppercase", color:C.gold }}>Меню</span>
          <div style={{ display:"flex", alignItems:"center", gap:14, justifyContent:"center", margin:"10px 0 20px" }}>
            <div style={{ width:60, height:1, background:`${C.gold}44` }} />
            <span style={{ color:C.gold }}>✦</span>
            <div style={{ width:60, height:1, background:`${C.gold}44` }} />
          </div>
          <h2 className="bistro" style={{ fontSize:"clamp(28px,4vw,42px)", fontWeight:600, color:C.dark }}>Авторская кухня</h2>
          <p className="sans" style={{ color:C.muted, marginTop:10, fontSize:13, fontWeight:300 }}>
            Завтраки ежедневно с открытия до 14:00 · Основное меню 14:00 – 22:30
          </p>
        </div>

        {/* Tabs */}
        <div className="tabs-row" style={{ marginBottom:44 }}>
          <div style={{ display:"flex", gap:8, width:"max-content", margin:"0 auto" }}>
            {Object.keys(MENU).map(tab => (
              <button key={tab} className={`tab-btn${activeTab===tab?" active":""}`} onClick={() => setActiveTab(tab)}>
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Cards */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(260px, 1fr))", gap:20 }}>
          {MENU[activeTab].map((item, i) => {
            const [c1, c2] = TAB_COLORS[activeTab] || ["#555","#888"];
            return (
              <div key={i} className="menu-card">
                {/* Photo or gradient placeholder */}
                <div style={{ height:170, overflow:"hidden", position:"relative", background:`linear-gradient(135deg,${c1},${c2})` }}>
                  {item.photo
                    ? <img src={item.photo} alt={item.name} style={{ width:"100%", height:"100%", objectFit:"cover" }} />
                    : <div style={{ width:"100%", height:"100%", display:"flex", alignItems:"center", justifyContent:"center" }}>
                        <UtensilsCrossed size={28} color="rgba(255,255,255,.2)" />
                      </div>
                  }
                </div>
                <div style={{ padding:"18px 20px" }}>
                  <h3 className="bistro" style={{ fontSize:15, fontWeight:600, color:C.dark, marginBottom:6, lineHeight:1.3 }}>{item.name}</h3>
                  <p className="sans" style={{ fontSize:12, color:C.muted, fontWeight:300, lineHeight:1.55, marginBottom:14 }}>{item.desc}</p>
                  <span className="bistro" style={{ fontSize:19, fontWeight:600, color:C.gold }}>{item.price}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>

    {/* ════ GALLERY ════ */}
    <section id="gallery" style={{ padding:"110px 40px", maxWidth:1200, margin:"0 auto" }}>
      <div style={{ textAlign:"center", marginBottom:60 }}>
        <span className="sans" style={{ fontSize:11, letterSpacing:".25em", textTransform:"uppercase", color:C.gold }}>Галерея</span>
        <div style={{ display:"flex", alignItems:"center", gap:14, justifyContent:"center", margin:"10px 0 20px" }}>
          <div style={{ width:60, height:1, background:`${C.gold}44` }} />
          <span style={{ color:C.gold }}>✦</span>
          <div style={{ width:60, height:1, background:`${C.gold}44` }} />
        </div>
        <h2 className="bistro" style={{ fontSize:"clamp(28px,4vw,42px)", fontWeight:600, color:C.dark }}>Атмосфера и вкус</h2>
      </div>

      <div className="gal-grid" style={{
        display:"grid",
        gridTemplateColumns:"repeat(3,1fr)",
        gridAutoRows:220,
        gap:12,
      }}>
        {GALLERY.map((g, i) => (
          <div key={i} className="gallery-item" style={{
            gridRow: g.span === 2 ? "span 2" : "span 1",
            borderRadius:2,
          }}>
            <img src={g.src} alt={g.label} />
            <div className="gallery-overlay">
              <span className="bistro" style={{ color:"#fff", fontSize:15, fontStyle:"italic" }}>{g.label}</span>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* ════ FEATURES ════ */}
    <section style={{ background:C.dark, padding:"110px 40px" }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:64 }}>
          <span className="sans" style={{ fontSize:11, letterSpacing:".25em", textTransform:"uppercase", color:C.gold }}>Почему мы</span>
          <div style={{ display:"flex", alignItems:"center", gap:14, justifyContent:"center", margin:"10px 0 20px" }}>
            <div style={{ width:60, height:1, background:`${C.gold}44` }} />
            <span style={{ color:C.gold }}>✦</span>
            <div style={{ width:60, height:1, background:`${C.gold}44` }} />
          </div>
          <h2 className="bistro" style={{ fontSize:"clamp(28px,4vw,42px)", fontWeight:600, color:"#fff" }}>Что делает нас особенными</h2>
        </div>

        <div className="feat-grid" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:20 }}>
          {[
            { Icon:ChefHat, t:"Авторская кухня",    d:"Каждое блюдо — результат творческого поиска шефа. Живые вкусы без шаблонов." },
            { Icon:Leaf,    t:"Свежие продукты",    d:"Работаем с локальными поставщиками, выбираем только лучшие ингредиенты." },
            { Icon:Heart,   t:"Тёплая атмосфера",   d:"Кирпич, бархат, живые цветы — пространство, куда хочется возвращаться." },
            { Icon:Star,    t:"Семейное место",      d:"Детское меню, можно с питомцами. Открыты для любых гостей каждый день." },
          ].map(({ Icon, t, d }, i) => (
            <div key={i} className="feature-card">
              <Icon size={30} color={C.gold} style={{ marginBottom:20 }} />
              <h3 className="bistro" style={{ fontSize:17, fontWeight:600, color:"#fff", marginBottom:12 }}>{t}</h3>
              <p className="sans" style={{ color:"rgba(255,255,255,.5)", fontSize:13, lineHeight:1.75, fontWeight:300 }}>{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ════ CONTACTS ════ */}
    <section id="contacts" style={{ padding:"110px 40px", background:C.cream }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:64 }}>
          <span className="sans" style={{ fontSize:11, letterSpacing:".25em", textTransform:"uppercase", color:C.gold }}>Контакты</span>
          <div style={{ display:"flex", alignItems:"center", gap:14, justifyContent:"center", margin:"10px 0 20px" }}>
            <div style={{ width:60, height:1, background:`${C.gold}44` }} />
            <span style={{ color:C.gold }}>✦</span>
            <div style={{ width:60, height:1, background:`${C.gold}44` }} />
          </div>
          <h2 className="bistro" style={{ fontSize:"clamp(28px,4vw,42px)", fontWeight:600, color:C.dark }}>Приходите в гости</h2>
        </div>

        <div className="two-col" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:48, alignItems:"start" }}>
          <div>
            {[
              { Icon:MapPin, label:"Адрес",           val:"Санкт-Петербург\nГражданская ул., 27 (м. Садовая)" },
              { Icon:Phone,  label:"Телефон",          val:"+7 911 929-07-97" },
              { Icon:Clock,  label:"Режим работы",     val:"Завтраки: ежедневно с открытия до 14:00\nОсновное меню: 14:00 – 22:30\nБистро работает до 23:00" },
            ].map(({ Icon, label, val }, i) => (
              <div key={i} style={{ display:"flex", gap:18, marginBottom:32, alignItems:"flex-start" }}>
                <Icon size={18} color={C.gold} style={{ marginTop:2, flexShrink:0 }} />
                <div>
                  <div className="sans" style={{ fontSize:10, letterSpacing:".2em", textTransform:"uppercase", color:C.gold, marginBottom:6 }}>{label}</div>
                  <div className="bistro" style={{ fontSize:15, color:C.dark, lineHeight:1.65, whiteSpace:"pre-line" }}>{val}</div>
                </div>
              </div>
            ))}
            <button className="btn-primary" style={{ marginTop:8 }}
              onClick={() => alert("Подключите вашу систему бронирования")}>
              Забронировать стол
            </button>
          </div>

          {/* Map placeholder — replace with Yandex/Google Maps iframe */}
          <div style={{
            background:"#E8DDD0", borderRadius:2, minHeight:340, overflow:"hidden",
            display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
            gap:12, border:"1px solid #D8CFC0",
          }}>
            {/* To embed Yandex map:
                <iframe src="https://yandex.ru/map-widget/v1/?ll=30.317,...&z=16" width="100%" height="340" frameBorder="0" /> */}
            <MapPin size={38} color={C.muted} />
            <p className="sans" style={{ fontSize:13, color:C.muted, textAlign:"center", lineHeight:1.65, maxWidth:220, fontWeight:300 }}>
              Вставьте сюда iframe с Яндекс.Картами или Google Maps
            </p>
            <a href="https://yandex.ru/maps/?text=Санкт-Петербург+Гражданская+27"
               target="_blank" rel="noreferrer"
               style={{
                 display:"inline-block",
                 fontFamily:S.sansFamily, fontSize:10, letterSpacing:".15em", textTransform:"uppercase",
                 color:C.gold, border:`1px solid ${C.gold}`, padding:"10px 22px", marginTop:4,
                 transition:"background .2s, color .2s",
               }}>
              Открыть на карте
            </a>
          </div>
        </div>
      </div>
    </section>

    {/* ════ FOOTER ════ */}
    <footer style={{ background:C.dark, padding:"44px 40px", textAlign:"center" }}>
      <div className="bistro" style={{ fontSize:22, fontWeight:700, color:"#fff", letterSpacing:".04em", marginBottom:4 }}>
        Julia <span style={{ color:C.gold }}>Child</span>
      </div>
      <div className="sans" style={{ fontSize:9, letterSpacing:".3em", textTransform:"uppercase", color:C.muted, marginBottom:24 }}>
        Bistro
      </div>
      <div style={{ display:"flex", justifyContent:"center", gap:32, flexWrap:"wrap", marginBottom:24 }}>
        {NAV.map(n => (
          <span key={n.id} className="nav-link" style={{ color:"rgba(255,255,255,.35)" }} onClick={() => go(n.id)}>{n.l}</span>
        ))}
      </div>
      <div style={{ width:44, height:1, background:`${C.gold}44`, margin:"0 auto 16px" }} />
      <p className="sans" style={{ color:"rgba(255,255,255,.22)", fontSize:11, fontWeight:300 }}>
        © 2026 Julia Child Bistro · Санкт-Петербург, Гражданская ул., 27
      </p>
    </footer>

    </div>
  );
}
