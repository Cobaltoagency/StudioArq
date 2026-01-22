import { Link } from "react-router-dom";
import { Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";

const quickLinks = [
  { label: "Proyectos", href: "/proyectos" },
  { label: "Estudio", href: "/estudio" },
  { label: "Servicios", href: "/servicios" },
  { label: "Contacto", href: "/contacto" },
];

const socialLinks = [
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border">
      <div className="container-wide section-padding">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Left: Logo + Tagline */}
          <div className="space-y-4">
            <Link
              to="/"
              className="font-['Cormorant_Garamond',serif] text-2xl font-light tracking-tight hover:opacity-70 transition-opacity inline-block"
            >
              Studio Arquitectura
            </Link>
            <p className="text-body text-muted-foreground max-w-xs">
              Creamos espacios que inspiran. Arquitectura contemporanea con un
              enfoque en la sostenibilidad y el diseno atemporal.
            </p>
            <div className="line-accent mt-6" />
          </div>

          {/* Center: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-caption text-muted-foreground">Enlaces</h4>
            <nav className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-body text-foreground/80 hover:text-foreground transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Right: Contact Info */}
          <div className="space-y-4">
            <h4 className="text-caption text-muted-foreground">Contacto</h4>
            <div className="space-y-3">
              <a
                href="mailto:info@studioarquitectura.com"
                className="flex items-center gap-3 text-body text-foreground/80 hover:text-foreground transition-colors"
              >
                <Mail className="h-4 w-4 text-primary" />
                info@studioarquitectura.com
              </a>
              <a
                href="tel:+34912345678"
                className="flex items-center gap-3 text-body text-foreground/80 hover:text-foreground transition-colors"
              >
                <Phone className="h-4 w-4 text-primary" />
                +34 912 345 678
              </a>
              <div className="flex items-start gap-3 text-body text-foreground/80">
                <MapPin className="h-4 w-4 text-primary mt-0.5" />
                <span>
                  Calle Gran Via 123
                  <br />
                  28013 Madrid, Espana
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border/50">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>

            {/* Copyright */}
            <p className="text-caption text-muted-foreground">
              {currentYear} Studio Arquitectura. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
