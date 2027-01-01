import React from "react";
import { MapPin, Phone, Instagram, Navigation } from "lucide-react";
import { Theme } from "../../types";

interface MapSectionProps {
  activeTheme: Theme;
}

const MapSection: React.FC<MapSectionProps> = ({ activeTheme }) => {
  return (
    <section id="location" className="bg-slate-50 px-6 py-24">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4 space-y-8">
          <h2 className="mb-6 text-4xl font-black tracking-tight text-slate-900">
            Onde estamos
          </h2>
          <div className="space-y-4">
            <div className="flex gap-4">
              <MapPin style={{ color: activeTheme.primary }} />
              <span className="text-slate-700">R. Augusta, 506 – SP</span>
            </div>
            <div className="flex gap-4">
              <Phone style={{ color: activeTheme.primary }} />
              <a href="tel:11998516263" className="text-slate-700">
                (11) 99851-6263
              </a>
            </div>
            <div className="flex gap-4">
              <Instagram style={{ color: activeTheme.primary }} />
              <span className="text-slate-700">@mostraloja</span>
            </div>
          </div>
          <button className="flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 py-4 font-bold text-white transition hover:bg-blue-700">
            <Navigation size={20} /> TRAÇAR ROTA
          </button>
        </div>
        <div className="h-[500px] overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-sm lg:col-span-8">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.40871900115!2d-46.649667!3d-23.553761!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59ad45353591%3A0xe54790089f2e308b!2sR.%20Augusta%2C%20506!5e0!3m2!1spt-BR!2sbr!4v1715891234567"
            width="100%"
            height="100%"
            style={{ border: 0 }}
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
