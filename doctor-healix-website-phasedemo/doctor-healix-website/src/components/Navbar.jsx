import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, ChevronDown, HeartPulse, Smile } from 'lucide-react'
import { navLinks } from '../data/site'
import { services } from '../data/services'
import Button from './Button'

export default function Navbar() {
  const [open,setOpen] = useState(false)
  const [serviceOpen,setServiceOpen] = useState(false)
  const close = () => { setOpen(false); setServiceOpen(false) }
  return <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-blue-50">
    <div className="container h-[78px] flex items-center justify-between gap-5">
      <Link to="/" onClick={close} className="flex items-center gap-3 shrink-0">
        <span className="w-11 h-11 rounded-2xl bg-brand text-white grid place-items-center"><Smile size={25}/></span>
        <span className="leading-tight"><b className="block text-brand text-[15px] sm:text-base">Doctor Healix</b><small className="text-slate-500 font-semibold tracking-[.16em] text-[9px]">DENTIST</small></span>
      </Link>
      <nav className="hidden xl:flex items-center gap-6 text-[13px] font-bold text-slate-600">
        {navLinks.slice(0,2).map(n=><NavLink key={n.to} to={n.to} className={({isActive})=>isActive?'text-brand':'hover:text-brand'}>{n.label}</NavLink>)}
        <div className="relative" onMouseEnter={()=>setServiceOpen(true)} onMouseLeave={()=>setServiceOpen(false)}>
          <button onClick={()=>setServiceOpen(v=>!v)} className="flex items-center gap-1 hover:text-brand">Services <ChevronDown size={14}/></button>
          {serviceOpen && <div className="absolute top-full left-0 pt-4 w-64"><div className="bg-white rounded-2xl shadow-xl border border-blue-50 p-2">{services.map(s=><Link onClick={close} key={s.slug} to={`/services/${s.slug}`} className="block px-4 py-3 rounded-xl hover:bg-mist text-sm">{s.title}</Link>)}<Link onClick={close} to="/services" className="block px-4 py-3 rounded-xl text-brand font-extrabold hover:bg-mist">All services</Link></div></div>}
        </div>
        {navLinks.slice(2).map(n=><NavLink key={n.to} to={n.to} className={({isActive})=>isActive?'text-brand':'hover:text-brand'}>{n.label}</NavLink>)}
        <Link to="/login" className="hover:text-brand">Login</Link>
      </nav>
      <div className="hidden xl:block"><Button/></div>
      <button aria-label={open?'Close menu':'Open menu'} className="xl:hidden p-2 text-brand" onClick={()=>setOpen(v=>!v)}>{open?<X/>:<Menu/>}</button>
    </div>
    {open && <div className="xl:hidden bg-white border-t border-blue-50 shadow-lg max-h-[80vh] overflow-auto">
      <nav className="container py-4 flex flex-col gap-1 text-sm font-bold">
        {navLinks.map(n=><Link onClick={close} key={n.to} to={n.to} className="py-3 border-b border-slate-100">{n.label}</Link>)}
        <button onClick={()=>setServiceOpen(v=>!v)} className="py-3 flex items-center justify-between">Services <ChevronDown size={16}/></button>
        {serviceOpen && services.map(s=><Link onClick={close} key={s.slug} to={`/services/${s.slug}`} className="pl-4 py-2 text-slate-600">{s.title}</Link>)}
        <Link onClick={close} to="/login" className="py-3">Login</Link>
        <Button className="mt-2" />
      </nav>
    </div>}
  </header>
}
