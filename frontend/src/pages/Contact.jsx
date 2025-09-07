import React, { useState } from "react";
import axios from "axios";
import { useI18n } from "../i18n";

export default function Contact() {
  const { t } = useI18n();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await axios.post("/api/contact", form);
  
      if (res.data && res.data.status === "ok") {
        setStatus("sent");
        setForm({ name: "", email: "", message: "" });
        // reload the page after 1.5s so user sees success first
        setTimeout(() => {
          window.location.reload();
        }, 1500);
      } else {
        setStatus("error");
      }
    } catch (err) {
      console.error(err.response?.data || err.message);
      setStatus("error");
    }
  };

  return (
    
    <section className="contact-section" style={{ maxWidth: "720px", margin: "0 auto" }}>
      <h1>{t.contact.title}</h1>
      <p>{t.contact.intro}</p>

      <form onSubmit={submit} className="contact-form">
        <div className="form-group">
          <input
            placeholder={t.nav.home === "Home" ? "Name" : "Nom"}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </div>

        <div className="form-group">
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </div>

        <div className="form-group">
          <textarea
            rows={6}
            placeholder={t.nav.home === "Home" ? "Message" : "Message"}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            required
          />
        </div>

        <button className="btn-primaryy" type="submit">
          Send Message
        </button>
      </form>

      {status === "sent" && (
        <div className="status success">Message sent. Thank you!</div>
      )}
      {status === "error" && (
        <div className="status error">
          Error sending message. Check console.
        </div>
      )}
    </section>
  );
}
