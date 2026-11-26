// src/components/sections/Education.jsx
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { schools } from "../../data/schools";
import FadeIn from "../ui/FadeIn";
import { StaggerContainer, StaggerItem } from "../ui/StaggerList";

const MotionLink = motion(Link);

function Education() {
  return (
    <section className="education section" id="education">
      <FadeIn className="section-heading">
        <span className="section-label">UNIT PENDIDIKAN</span>
        <h2>Pendidikan untuk Setiap Jenjang</h2>
        <p>
          Kami menyediakan pendidikan mulai dari usia dini hingga tingkat
          kejuruan.
        </p>
      </FadeIn>

      <StaggerContainer className="school-grid">
        {schools.map((school) => (
          <StaggerItem key={school.slug}>
            <div className="school-card">
              <img src={school.image} alt={school.fullName} />
              <div className="school-info">
                <h3>{school.name}</h3>
                <h4>{school.fullName}</h4>
                <p>{school.description}</p>
                <MotionLink
                  to={`/galeri/${school.slug}`}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  Informasi Selengkapnya →
                </MotionLink>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}

export default Education;