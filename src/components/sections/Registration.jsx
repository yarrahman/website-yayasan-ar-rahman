// src/components/sections/Registration.jsx
import { registrationFormUrl } from "../../data/contact";
import FadeIn from "../ui/FadeIn";
import MotionButton from "../ui/MotionButton";

function Registration() {
  return (
    <section className="registration section" id="registration">
      <FadeIn className="section-heading">
        <span className="section-label">PENDAFTARAN ONLINE</span>
        <h2>Penerimaan Peserta Didik Baru</h2>
        <p>
          Silakan klik tombol di bawah untuk mengisi formulir pendaftaran
          peserta didik baru Yayasan Ar-Rahman.
        </p>

        <MotionButton
          href={registrationFormUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="registration-button"
        >
          Daftar Sekarang
        </MotionButton>
      </FadeIn>
    </section>
  );
}

export default Registration;