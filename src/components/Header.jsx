import { useState } from "react";
import { Menu, X, Ticket } from "lucide-react";
import { siteConfig } from "../config/site.config";
import { ticketWhatsappUrl } from "../utils/whatsapp";

const links = [
  ["La historia", "#historia"],
  ["Programa", "#programa"],
  ["Invitados", "#invitados"],
  ["La academia", "#academia"],
  ["Videos", "#videos"],
  ["Talleres", "#talleres"]
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <a className="brand" href="#inicio" aria-label={siteConfig.institution}>
        <img src={siteConfig.logo} alt="Colores de Mi Tierra" />
        <span><strong>COLORES DE MI TIERRA</strong><small>ESCUELA DE DANZA Y ARTE</small></span>
      </a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Cerrar menú" : "Abrir menú"}>
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? "main-nav is-open" : "main-nav"}>
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="nav-ticket" href={ticketWhatsappUrl()} target="_blank" rel="noreferrer"><Ticket size={16} /> Entradas</a>
      </nav>
    </header>
  );
}
