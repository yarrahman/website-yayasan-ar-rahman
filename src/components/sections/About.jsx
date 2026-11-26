// src/components/sections/About.jsx
import FadeIn from "../ui/FadeIn";

function About() {
  return (
    <section className="about section" id="about">
      <FadeIn className="about-image">
        <img src="/images/gedung1.jpeg" alt="Lingkungan yayasan pendidikan" />
      </FadeIn>

      <div className="about-content">
        <FadeIn>
          <span className="section-label">TENTANG KAMI</span>
          <h2>Mengenal Lebih Dekat Yayasan Kami</h2>
        </FadeIn>

        <FadeIn delay={0.1}>
          <p>
            Yayasan kami merupakan lembaga pendidikan yang berkomitmen
            memberikan pelayanan pendidikan berkualitas bagi masyarakat.
          </p>
          <p>
            Dengan empat jenjang pendidikan, yaitu PAUD, MI, MTs, dan SMK, kami
            berusaha menciptakan lingkungan belajar yang nyaman, berkualitas,
            dan berkarakter.
          </p>
        </FadeIn>

        <FadeIn delay={0.2} className="vision-box">
          <h3>Visi Yayasan</h3>
          <p>
            Menjadi lembaga pendidikan yang unggul dalam ilmu pengetahuan,
            teknologi, dan pembentukan karakter generasi bangsa.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

export default About;