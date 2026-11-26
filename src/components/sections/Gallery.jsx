// src/components/sections/Gallery.jsx
import { motion } from "framer-motion";
import { activities } from "../../data/activities";
import FadeIn from "../ui/FadeIn";
import { StaggerContainer, StaggerItem } from "../ui/StaggerList";

function Gallery() {
  return (
    <section className="gallery section" id="gallery">
      <FadeIn className="section-heading">
        <span className="section-label">GALERI KEGIATAN</span>
        <h2>Dokumentasi Yayasan Ar-Rahman</h2>
        <p>
          Berbagai aktivitas dan kegiatan peserta didik di lingkungan Yayasan
          Ar-Rahman.
        </p>
      </FadeIn>

      <StaggerContainer className="gallery-grid">
        {activities.map((item, index) => (
          <StaggerItem key={index}>
            <motion.div
              className="gallery-item"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <motion.img
                src={`/images/${item.image}`}
                alt={item.name}
                loading="lazy"
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.4 }}
              />
              <h3>{item.name}</h3>
            </motion.div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}

export default Gallery;
