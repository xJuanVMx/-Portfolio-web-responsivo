// src/components/Footer/Footer.jsx
import "./Footer.css";

export const Footer = () => {
  return (
    <footer className="footer" id="contacto">

      <h2 className="footer__titulo">Contacto</h2>

      <p className="footer__descripcion">
        Si deseas comunicarte conmigo, puedes hacerlo a través de los siguientes medios.
      </p>

      <div className="footer__contacto">

        <div className="footer__item">
          <span>📧</span>
          <a href="mailto:juandavid@example.com">
            juandavid@example.com
          </a>
        </div>

        <div className="footer__item">
          <span>💻</span>
          <a
            href="https://github.com/TU-USUARIO"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>


        <div className="footer__item">
          <span>📍</span>
          <p>Armenia, Quindío - Colombia</p>
        </div>

      </div>

      <hr />

      <p className="footer__copy">
        © 2026 Juan David Vera Moreno — Hecho con React y Vite
      </p>

    </footer>
  );
};