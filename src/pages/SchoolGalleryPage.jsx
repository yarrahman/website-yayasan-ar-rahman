// src/pages/SchoolGalleryPage.jsx
import { Link, useParams } from "react-router-dom";
import { schools } from "../data/schools";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import FadeIn from "../components/ui/FadeIn";
import { StaggerContainer, StaggerItem } from "../components/ui/StaggerList";

function SchoolGalleryPage() {
  const { slug } = useParams();
  const school = schools.find((item) => item.slug === slug);

  if (!school) {
    return (
      <>
        <Navbar />
        <section className="school-gallery-page section">
          <FadeIn>
            <h2>Halaman tidak ditemukan</h2>
            <Link to="/#education">Kembali ke Pendidikan</Link>
          </FadeIn>
        </section>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <section className="school-gallery-page section">
        <FadeIn className="section-heading">
          <span className="section-label">GALERI {school.name}</span>
          <h2>Dokumentasi {school.fullName}</h2>
          <p>
            Kumpulan foto kegiatan dan aktivitas peserta didik {school.fullName}
            Yayasan Ar-Rahman.
          </p>
        </FadeIn>

        {school.gallery.length > 0 ? (
          <StaggerContainer className="school-gallery-grid">
            {school.gallery.map((photo, index) => (
              <StaggerItem key={index}>
                <div className="gallery-item">
                  <img
                    src={`/images/${school.slug}/${photo.image}`}
                    alt={photo.name}
                    loading="lazy"
                  />
                  <h3>{photo.name}</h3>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        ) : (
          <p className="empty-gallery">
            Dokumentasi foto untuk jenjang {school.name} akan segera
            ditambahkan.
          </p>
        )}

        <FadeIn className="gallery-back">
          <Link to="/#education">← Kembali ke Pendidikan</Link>
        </FadeIn>
      </section>
      <Footer />
    </>
  );
}

export default SchoolGalleryPage;