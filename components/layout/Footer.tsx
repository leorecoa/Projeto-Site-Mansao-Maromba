import React from "react";
import { Theme } from "../../types";
import { Instagram, MapPin, Phone, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

interface FooterProps {
  activeTheme: Theme;
}

const Footer: React.FC<FooterProps> = ({ activeTheme }) => {
  return (
    <footer className="pt-24 pb-12 px-6 bg-white text-slate-900 border-t border-slate-200">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <img
                src="/favicon.svg"
                alt="MostraLoja Logo"
                className="w-12 h-12 object-contain"
              />
              <span className="font-syncopate font-bold text-xl tracking-tighter">
                MOSTRALOJA
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Vitrine simples da sua loja: produtos, preços e pedido sem
              dificuldade.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="p-3 rounded-xl bg-slate-100 hover:bg-slate-200 transition-colors"
                style={{ color: activeTheme.primary }}
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="p-3 rounded-xl bg-slate-100 hover:bg-slate-200 transition-colors"
                style={{ color: activeTheme.primary }}
              >
                <MessageCircle size={20} />
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-syncopate font-bold mb-6 text-sm tracking-widest uppercase">
              Explore
            </h4>
            <ul className="space-y-4 text-slate-600 text-sm font-medium">
              <li>
                <a
                  href="#hero"
                  className="hover:text-slate-900 transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  className="hover:text-slate-900 transition-colors"
                >
                  Combos
                </a>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="hover:text-slate-900 transition-colors"
                >
                  Termos
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy"
                  className="hover:text-slate-900 transition-colors"
                >
                  Privacidade
                </Link>
              </li>
              <li>
                <Link
                  to="/faq"
                  className="hover:text-slate-900 transition-colors"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-syncopate font-bold mb-6 text-sm tracking-widest uppercase">
              Contato
            </h4>
            <ul className="space-y-4 text-slate-600 text-sm font-medium">
              <li className="flex items-start gap-3">
                <MapPin
                  size={16}
                  className="mt-0.5"
                  style={{ color: activeTheme.primary }}
                />
                <span>R. Augusta, 506, SP</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} style={{ color: activeTheme.primary }} />
                <a href="tel:11998516263" className="hover:text-slate-900">
                  (11) 99851-6263
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-syncopate font-bold mb-6 text-sm tracking-widest uppercase">
              Horários
            </h4>
            <div className="glass-card p-6 rounded-2xl">
              <p className="text-xs text-gray-500 mb-1 uppercase tracking-widest font-bold">
                Segunda à Sábado
              </p>
              <p className="text-lg font-bold">10h00 às 22h00</p>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-200 text-center">
          <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">
            © {new Date().getFullYear()} MOSTRALOJA DISTRIBUIDORA.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
