// src/components/sections/Hero.jsx
const levels = [
  { name: "PAUD", desc: "Pendidikan anak usia dini" },
  { name: "MI", desc: "Madrasah Ibtidaiyah" },
  { name: "MTs", desc: "Madrasah Tsanawiyah" },
  { name: "SMK", desc: "Sekolah Menengah Kejuruan" },
];

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <span className="hero-label">SELAMAT DATANG DI WEBSITE RESMI KAMI</span>

        <h1>
          Membangun Generasi
          <span>Cerdas, Berakhlak, dan Berprestasi</span>
        </h1>

        <p>
          Bersama yayasan kami, wujudkan masa depan generasi bangsa melalui
          pendidikan berkualitas dari tingkat PAUD hingga Sekolah Menengah
          Kejuruan.
        </p>

        <div className="hero-actions">
          <a href="#education" className="btn-primary">
            Jelajahi Pendidikan
          </a>
          <a href="#about" className="btn-outline">
            Tentang Yayasan
          </a>
        </div>
      </div>

      <div className="hero-levels">
        {levels.map((level) => (
          <a key={level.name} href="#education" className="hero-level">
            <strong>{level.name}</strong>
            <span>{level.desc}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Hero;