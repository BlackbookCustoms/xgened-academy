import React from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSiteContent } from '@/hooks/useSiteContent';

const Footer = () => {
  const { get } = useSiteContent();
  const email      = get('contact_email',           'info@xgenacademy.com');
  const recipients = get('contact_email_recipients', email);   // mailto target — falls back to display
  const phone      = get('contact_phone',           '+1 (661)-588-3841');
  const address    = get('contact_address',         '10120 Rosedale Highway\nBakersfield, CA, 93312');
  const phoneHref = 'tel:' + phone.replace(/[^+0-9]/g, '');
  const mailtoHref = `mailto:${recipients.split(',').map((r) => r.trim()).filter(Boolean).join(',')}`;
  const addressLines = address.split('\n');

  return (
    <footer className="bg-[#001F3F] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">
              XGEN <span className="text-blue-400">Academy</span>
            </h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              Building tomorrow's technical leaders through ASE approved framework, consistently elevated expectations, and the will to help people succeed.
            </p>
            <p className="text-sm text-gray-400">
              © 2026 XGEN Academy. All rights reserved.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-blue-400">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-blue-400 shrink-0" />
                <a href={mailtoHref} className="text-gray-300 hover:text-white transition-colors">{email}</a>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-blue-400 shrink-0" />
                <a href={phoneHref} className="text-gray-300 hover:text-white transition-colors">{phone}</a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-blue-400 shrink-0 mt-1" />
                <p className="text-gray-300">
                  {addressLines.map((line, i) => (
                    <React.Fragment key={i}>
                      {line}{i < addressLines.length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-blue-400">Connect With Us</h4>
            <div className="flex flex-wrap gap-4 mb-6">
              <a
                href="https://www.facebook.com/p/XGen-Academy-61575094842200/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 p-3 rounded-lg hover:bg-blue-600 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://www.instagram.com/xgenacademy/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 p-3 rounded-lg hover:bg-pink-600 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
            <div className="space-y-2">
              <Link to="/store" className="block text-gray-300 hover:text-white transition-colors">
                XGEN Store
              </Link>
              <Link to="/admin-dashboard" className="block text-gray-300 hover:text-white transition-colors">
                Admin Dashboard
              </Link>
              <a href="#" className="block text-gray-300 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="block text-gray-300 hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="block text-gray-300 hover:text-white transition-colors">Student Resources</a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center text-gray-400 text-sm">
          <p>Empowering the next generation of technical professionals since 2025</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
