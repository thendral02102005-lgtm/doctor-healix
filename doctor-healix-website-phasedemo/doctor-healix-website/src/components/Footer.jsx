import { Link } from 'react-router-dom'
import { MapPin, Phone, Clock, Instagram, Facebook, Mail, Smile } from 'lucide-react'
import { clinic, navLinks } from '../data/site'
export default function Footer() {
 return <footer className="bg-[#092b61] text-white pt-16 pb-8">
  <div className="container grid md:grid-cols-2 lg:grid-cols-4 gap-10">
   <div><div className="flex items-center gap-3 mb-5"><span className="w-11 h-11 rounded-2xl bg-white/10 grid place-items-center"><Smile/></span><b className="text-lg">Doctor Healix Dentist</b></div><p className="text-blue-100/75 text-sm leading-7">Thoughtful dental care with compassion, technology and excellence.</p><div className="flex gap-3 mt-5"><a aria-label="Instagram" href="#" className="p-2 rounded-full bg-white/10"><Instagram size={18}/></a><a aria-label="Facebook" href="#" className="p-2 rounded-full bg-white/10"><Facebook size={18}/></a></div></div>
   <div><h3 className="font-extrabold mb-5">Contact</h3><ul className="space-y-4 text-sm text-blue-100/80"><li className="flex gap-3"><MapPin size={18}/><span>{clinic.address}</span></li><li className="flex gap-3"><Phone size={18}/><span>{clinic.phone}</span></li><li className="flex gap-3"><Mail size={18}/><span>{clinic.email}</span></li></ul><a className="inline-block underline text-sm mt-4" href={clinic.mapUrl} target="_blank" rel="noreferrer">Open map</a></div>
   <div><h3 className="font-extrabold mb-5">Opening hours</h3><div className="flex gap-3 text-sm text-blue-100/80"><Clock size={18}/><div>{clinic.hours}<br/>{clinic.sunday}</div></div></div>
   <div><h3 className="font-extrabold mb-5">Explore</h3><div className="grid grid-cols-2 gap-3 text-sm text-blue-100/80">{navLinks.map(n=><Link key={n.to} to={n.to} className="hover:text-white">{n.label}</Link>)}<Link to="/services">Services</Link><Link to="/login">Login</Link></div></div>
  </div><div className="container border-t border-white/15 mt-12 pt-6 text-xs text-blue-100/60 flex flex-col sm:flex-row justify-between gap-3"><span>© {new Date().getFullYear()} Doctor Healix Dentist. All rights reserved.</span><span>Website content is for general information, not a substitute for dental advice.</span></div>
 </footer>
}
