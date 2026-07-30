import { Link } from "react-router-dom";
import { Instagram, Mail, Phone, MapPin, Flame } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-carbon border-t border-border mt-16">
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-14 grid gap-10 md:grid-cols-5">
        <div className="md:col-span-2">
          <Link to="/" className="flex items-center gap-2 mb-4">
            <span className="grid place-items-center h-9 w-9 rounded-md bg-gradient-orange">
              <Flame className="h-5 w-5 text-primary-foreground" strokeWidth={2.5} />
            </span>
            <span className="font-display text-2xl">
              MOTO<span className="text-primary">SCHOOL</span>
            </span>
          </Link>
          <p className="text-sm text-muted-foreground max-w-md">
            Escuela de motociclismo off-road. Clases, entrenamientos, venta y renta de motos, y
            experiencias para amantes de las dos ruedas. (Contenido demo — sin datos empresariales
            reales.)
          </p>
          <a
            href="https://www.instagram.com/motoschool.pe/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 mt-6 text-sm text-primary hover:text-primary-glow transition-colors"
          >
            <Instagram className="h-4 w-4" />
            @motoschool.pe
          </a>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider">Explorar</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/clases" className="hover:text-foreground">Clases</Link></li>
            <li><Link to="/motos" className="hover:text-foreground">Motocicletas</Link></li>
            <li><Link to="/renta" className="hover:text-foreground">Renta</Link></li>
            <li><Link to="/experiencias" className="hover:text-foreground">Experiencias</Link></li>
            <li><Link to="/nosotros" className="hover:text-foreground">Nosotros</Link></li>
            <li><Link to="/contacto" className="hover:text-foreground">Contacto</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider">Legal</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/terminos-y-condiciones" className="hover:text-foreground">Términos y condiciones</Link></li>
            <li><Link to="/politica-de-privacidad" className="hover:text-foreground">Política de privacidad</Link></li>
            <li><Link to="/envios-y-entregas" className="hover:text-foreground">Envíos y entregas</Link></li>
            <li><Link to="/cambios-y-devoluciones" className="hover:text-foreground">Cambios y devoluciones</Link></li>
            <li><Link to="/libro-de-reclamaciones" className="font-semibold text-primary hover:text-primary-glow">Libro de Reclamaciones</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider">Contacto (demo)</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /> +51 000 000 000</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /> hola@motoschool.demo</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Lima, Perú</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-6 text-xs text-muted-foreground flex flex-col md:flex-row items-center justify-between gap-2">
          <span>© {new Date().getFullYear()} MotoSchool Perú — Demo visual.</span>
          <span>Datos, precios y textos son referenciales para prototipo.</span>
        </div>
      </div>
    </footer>
  );
}
