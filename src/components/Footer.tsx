import { Mail, Phone, MapPin, ArrowUp, Shield } from 'lucide-react';
import { EFA_CONTACT } from '../data/products';
import Image from 'next/image';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src="/logos/efa-tech.webp"
                alt="EFA TECHNOLOGIE Logo"
                width={48}
                height={48}
                loading="lazy"
                placeholder="empty"
                className="w-12 h-12 rounded-xl object-contain shrink-0"
                style={{ width: '48px', height: '48px' }}
              />
              <span className="text-white font-extrabold text-xl tracking-tight">
                EFA <span className="text-[#38bdf8]">TECHNOLOGIE</span>
              </span>
            </div>

            {/* Société IT complète requise */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800/90 border border-slate-700/80 text-xs font-bold text-[#38bdf8] shadow-xs">
              <span>EFA TECHNOLOGIE - Société IT complète, pas seulement une application.</span>
            </div>

            <p className="text-sm text-slate-400 font-medium">
              « {EFA_CONTACT.slogan} »
            </p>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              L'éditeur technologique et société de services informatiques qui propulse les entreprises, écoles, commerçants et PME au Togo et en Afrique.
            </p>

            <div className="pt-2 text-xs text-slate-500">
              Conçu avec fierté à Lomé, République Togolaise 🇹🇬
            </div>
          </div>

          {/* Solutions & Services Column */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Solutions &amp; Services
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#services" className="hover:text-white transition-colors text-[#38bdf8] font-semibold">
                  Nos 6 Services IT Sur-Mesure
                </a>
              </li>
              <li>
                <a
                  href="https://efa-resto-livro.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  EFA RESTO-LIVRO (Bar, Resto &amp; Hôtel)
                </a>
              </li>
              <li>
                <a href="#solutions" className="hover:text-white transition-colors">
                  EFA SCHOOL (App Scolaire)
                </a>
              </li>
              <li>
                <a
                  href="https://efa-aconta.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  EFA ACONTA (Web)
                </a>
              </li>
              <li>
                <a
                  href="https://efa-suite.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  EFA SUITE (Facture + EFA Mon prix)
                </a>
              </li>
              <li>
                <a
                  href="https://efa-garde.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  EFA GARDE (Pharmacies de garde)
                </a>
              </li>
              <li>
                <a href="#telechargements" className="hover:text-white transition-colors">
                  Télécharger les fichiers APK
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links Column */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#accueil" className="hover:text-white transition-colors">
                  Accueil
                </a>
              </li>
              <li>
                <a href="#solutions" className="hover:text-white transition-colors">
                  Catalogue Store
                </a>
              </li>
              <li>
                <a href="#pourquoi" className="hover:text-white transition-colors">
                  Pourquoi EFA Tech
                </a>
              </li>
              <li>
                <a href="#fondateur" className="hover:text-[#D4AF37] transition-colors flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                  <span>À Propos du Fondateur</span>
                </a>
              </li>
              <li>
                <a href="#telechargements" className="hover:text-white transition-colors">
                  Installation Android
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Support Client
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Contact Direct
            </h4>
            <div className="space-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#38bdf8] shrink-0" />
                <a href={`mailto:${EFA_CONTACT.email}`} className="hover:text-white">
                  {EFA_CONTACT.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#38bdf8] shrink-0" />
                <a href={`tel:${EFA_CONTACT.phone1Clean}`} className="hover:text-white">
                  {EFA_CONTACT.phone1}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#38bdf8] shrink-0" />
                <a href={`tel:${EFA_CONTACT.phone2Clean}`} className="hover:text-white">
                  {EFA_CONTACT.phone2}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#38bdf8] shrink-0" />
                <span>{EFA_CONTACT.location}</span>
              </div>

              {/* Réseaux Sociaux : TikTok & Facebook */}
              <div className="pt-3 border-t border-slate-800/80">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
                  Suivez EFA TECHNOLOGIE
                </p>
                <div className="flex items-center gap-2.5">
                  <a
                    href="https://tiktok.com/@efatech"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="TikTok EFA TECHNOLOGIE"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 hover:text-white transition-colors text-xs font-semibold"
                  >
                    {/* True TikTok Icon */}
                    <svg
                      className="w-3.5 h-3.5 fill-current shrink-0"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                    </svg>
                    <span>TikTok</span>
                  </a>

                  <a
                    href="https://facebook.com/efatechnologie"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook EFA TECHNOLOGIE"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1877F2]/15 hover:bg-[#1877F2]/30 border border-[#1877F2]/40 text-blue-300 hover:text-white transition-colors text-xs font-semibold"
                  >
                    {/* True Facebook Icon */}
                    <svg
                      className="w-3.5 h-3.5 fill-current shrink-0"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
                    </svg>
                    <span>Facebook</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} EFA TECHNOLOGIE. Tous droits réservés.
          </div>

          <div className="flex items-center gap-6">
            <span>Togo · Afrique de l'Ouest</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
            >
              <span>Haut de page</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
