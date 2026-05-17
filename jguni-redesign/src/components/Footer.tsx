import Link from "next/link";
import { BookOpen, MapPin, Phone, Mail, Link as LinkIcon, Share2, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-2">
              <BookOpen className="h-8 w-8 text-accent" />
              <span className="font-bold text-2xl tracking-tight text-white">
                JG University
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Empowering students with experiential learning and knowledge beyond the pages of books. Sponsored by ASIA Charitable Trust.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand transition-colors text-white">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand transition-colors text-white">
                <Share2 className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand transition-colors text-white">
                <LinkIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="#about" className="hover:text-accent transition-colors">About Us</Link></li>
              <li><Link href="#programs" className="hover:text-accent transition-colors">Academic Programs</Link></li>
              <li><Link href="#" className="hover:text-accent transition-colors">Admissions 2024</Link></li>
              <li><Link href="#" className="hover:text-accent transition-colors">Placements</Link></li>
              <li><Link href="#" className="hover:text-accent transition-colors">Campus Life</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Colleges</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="#" className="hover:text-accent transition-colors">School of Management</Link></li>
              <li><Link href="#" className="hover:text-accent transition-colors">School of Computing</Link></li>
              <li><Link href="#" className="hover:text-accent transition-colors">School of Commerce</Link></li>
              <li><Link href="#" className="hover:text-accent transition-colors">School of Engineering</Link></li>
              <li><Link href="#" className="hover:text-accent transition-colors">School of Aviation</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" />
                <span>JG Campus of Excellence, SG Highway, Ahmedabad, Gujarat, India</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-accent mr-3 flex-shrink-0" />
                <span>+91 123 456 7890</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-accent mr-3 flex-shrink-0" />
                <span>info@jguni.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} JG University. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
