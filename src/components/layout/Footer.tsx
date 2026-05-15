import { Link } from 'react-router-dom';
import { Phone, MapPin, Mail, Instagram, Facebook, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-white text-xl font-bold mb-4">SAN'S DENTAL</h3>
            <p className="text-sm leading-relaxed max-w-sm">
              Votre sourire mérite des soins dentaires de qualité à Ngaoundéré. 
              Spécialisé en soins dentaires, prothèses, chirurgie dentaire et implants.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="hover:text-teal-400 decoration-none"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-teal-400 decoration-none"><Instagram className="w-5 h-5" /></a>
              <a href="https://wa.me/237674139413" className="hover:text-teal-400 decoration-none"><MessageCircle className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Accueil</Link></li>
              <li><Link to="/a-propos" className="hover:text-white transition-colors">À propos</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-teal-400 mt-1 flex-shrink-0" />
                <span>8HCR+473, Ngaoundéré</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-teal-400 flex-shrink-0" />
                <span>6 74 13 94 13</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-teal-400 flex-shrink-0" />
                <span>contact@sansdental.cm</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© {new Date().getFullYear()} SAN'S DENTAL. Tous droits réservés.</p>
          <div className="flex gap-6">
            <Link to="#" className="hover:text-white">Mentions légales</Link>
            <Link to="#" className="hover:text-white">Confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
