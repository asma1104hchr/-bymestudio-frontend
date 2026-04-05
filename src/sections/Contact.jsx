import React, { useState } from "react";
import { useLang } from "../i18n/LangContext";
import "./Contact.css";

export default function Contact() {
  const { t } = useLang();
  const c = t.contact;
  const o = c.serviceOptions;

  const [form, setForm] = useState({
    name: "",
    service: "",
    desc: "",
    contact: "",
    lang: "",
  });

  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(false);

    try {
      const res = await fetch(
        "https://bymestudio-backend.onrender.com/",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        },
      );

      if (res.ok) {
        setSent(true);
        setTimeout(() => setSent(false), 4000);
        setForm({ name: "", service: "", desc: "", contact: "", lang: "" });
      } else {
        setError(true);
      }
    } catch (err) {
      console.error("Erreur:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="contact__bg" />

      <div className="container">
        <div className="contact__header">
          <div className="badge badge-blue">{c.badge}</div>

          <h2 className="section-title">
            {c.title1} <span className="text-gradient">{c.title2}</span>
          </h2>

          <p className="section-sub">{c.sub}</p>

          <p className="contact__lang-note">
            💬 Vous pouvez nous écrire en français, arabe ou kabyle (ⵜⴰⵎⴰⵣⵉⵖⵜ).
            L'important est de bien exprimer votre idée — on s'occupe du reste.
          </p>
        </div>

        <div className="contact__layout">
          {/* LEFT */}
          <div className="contact__left">
            <div className="contact__methods">
              {c.methods.map((m, i) => (
                <div className="contact__method" key={i}>
                  <div
                    className="contact__method-icon"
                    style={{
                      background: `${["#25D366", "#2563eb", "#9333ea"][i]}15`,
                      color: ["#25D366", "#2563eb", "#9333ea"][i],
                    }}
                  >
                    {m.icon}
                  </div>

                  <div>
                    <div className="contact__method-label">{m.label}</div>
                    <div className="contact__method-value">{m.value}</div>
                    <div className="contact__method-sub">{m.sub}</div>
                  </div>
                </div>
              ))}

              {/* Téléphone / WhatsApp */}
              <div className="contact__method">
                <div
                  className="contact__method-icon"
                  style={{
                    background: "#f9731615",
                    color: "#f97316",
                  }}
                >
                  📞
                </div>
                <div>
                  <div className="contact__method-label">
                    Téléphone & WhatsApp
                  </div>
                  <div className="contact__method-value">
                    <a
                      href="https://wa.me/0549332090"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "inherit", textDecoration: "none" }}
                    >
                      05 49 33 20 90
                    </a>
                  </div>
                  <div className="contact__method-sub">Appel ou WhatsApp</div>
                </div>
              </div>
            </div>

            <div className="contact__promise">
              <h4>{c.promiseTitle}</h4>
              <ul>
                {c.promises.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* RIGHT */}
          <div className="contact__right">
            <div className="contact__form-card">
              {sent ? (
                <div className="contact__success">
                  <div className="contact__success-icon">{c.successIcon}</div>
                  <h3>{c.successTitle}</h3>
                  <p>{c.successDesc}</p>
                </div>
              ) : (
                <form className="contact__form" onSubmit={handleSubmit}>
                  <h3 className="contact__form-title">{c.formTitle}</h3>

                  {/* NOM */}
                  <div className="contact__field">
                    <label>{c.fieldName}</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder={c.fieldNamePlaceholder}
                      required
                    />
                  </div>

                  {/* SERVICE */}
                  <div className="contact__field">
                    <label>{c.fieldService}</label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      required
                    >
                      <option value="">{c.fieldServiceDefault}</option>

                      <optgroup label={o.design}>
                        <option>{o.card}</option>
                        <option>{o.poster}</option>
                      </optgroup>

                      <optgroup label={o.web}>
                        <option>{o.vitrine}</option>
                        <option>{o.modernisation}</option>
                      </optgroup>

                      <optgroup label={o.students}>
                        <option>{o.expose}</option>
                        <option>{o.ppt}</option>
                        <option>{o.memoire}</option>
                        <option>{o.pack}</option>
                      </optgroup>
                    </select>
                  </div>

                  {/* LANGUE */}
                  <div className="contact__field">
                    <label>Langue de communication</label>
                    <select
                      name="lang"
                      value={form.lang}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Choisir une langue</option>
                      <option>Français</option>
                      <option>Arabe</option>
                      <option>Kabyle</option>
                    </select>
                  </div>

                  {/* DESCRIPTION — optionnel */}
                  <div className="contact__field">
                    <label>
                      {c.fieldDesc}{" "}
                      <span style={{ fontSize: "0.8em", color: "#888" }}>
                        (optionnel)
                      </span>
                    </label>
                    <textarea
                      name="desc"
                      value={form.desc}
                      onChange={handleChange}
                      placeholder={c.fieldDescPlaceholder}
                      rows={4}
                    />
                  </div>

                  {/* CONTACT */}
                  <div className="contact__field">
                    <label>{c.fieldContact}</label>
                    <input
                      type="text"
                      name="contact"
                      value={form.contact}
                      onChange={handleChange}
                      placeholder={c.fieldContactPlaceholder}
                      required
                    />
                  </div>

                  {/* ERREUR */}
                  {error && (
                    <p
                      style={{
                        color: "red",
                        fontSize: "13px",
                        textAlign: "center",
                      }}
                    >
                      ❌ Une erreur s'est produite. Réessayez.
                    </p>
                  )}

                  <button
                    type="submit"
                    className="btn btn-primary contact__submit"
                    disabled={loading}
                  >
                    {loading ? "Envoi en cours..." : c.submitBtn}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
