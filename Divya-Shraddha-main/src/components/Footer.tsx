import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-orange-900 to-amber-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4" style={{ fontFamily: 'Georgia, serif' }}>
              Divya Shraddha
            </h3>
            <p className="text-orange-200 mb-4">
              Your trusted source for authentic temple essentials and puja items.
              Bringing divinity to your doorstep.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-orange-300" />
                <span className="text-orange-200">+91 93071 28528</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-orange-300" />
                <span className="text-orange-200">info@divyashraddha.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-orange-300" />
                <span className="text-orange-200">Chandwad, Nashik, India</span>
              </div>
              <div className="flex items-center space-x-3">
                <MessageCircle className="w-5 h-5 text-orange-300" />
                <a
                  href="https://wa.me/919307128528"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange-200 hover:text-white transition-colors"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Business Hours</h3>
            <div className="space-y-2 text-orange-200">
              <p>Monday - Saturday: 9:00 AM - 8:00 PM</p>
              <p>Sunday: 10:00 AM - 6:00 PM</p>
              <p className="mt-4 text-sm">All major festivals: Special timings</p>
            </div>
          </div>
        </div>

        <div className="border-t border-orange-800 mt-8 pt-8 text-center">
          <p className="text-orange-300">
            &copy; {new Date().getFullYear()} Divya Shraddha. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
