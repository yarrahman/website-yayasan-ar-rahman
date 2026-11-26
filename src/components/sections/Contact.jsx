// src/components/sections/Contact.jsx
import { contact } from "../../data/contact";
import FadeIn from "../ui/FadeIn";

function Contact() {
  return (
    <section className="contact section" id="contact">
      <FadeIn>
        <span className="section-label">HUBUNGI KAMI</span>
        <h2>Mari Bergabung Bersama Kami</h2>
        <p>
          Dapatkan informasi lebih lanjut mengenai yayasan dan unit pendidikan
          yang tersedia.
        </p>
      </FadeIn>

      <FadeIn delay={0.15} className="contact-info">
        <p>📍 Alamat: {contact.address}</p>
        <p>📞 Telepon: {contact.phone}</p>
        <p>
          ✉️ Email: <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </p>
      </FadeIn>
    </section>
  );
}

export default Contact;
