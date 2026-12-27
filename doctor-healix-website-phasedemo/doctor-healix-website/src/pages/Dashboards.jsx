import { useMemo, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { Activity, CalendarDays, Clock3, Users, FileText, LogOut, LayoutDashboard, UserRound, Stethoscope, ShieldCheck, CheckCircle2, CircleAlert, Search, Plus, ArrowUpRight, HeartPulse } from 'lucide-react'
import { adminAppointments, adminPatients, demoAccounts, doctorAppointments, patientAppointments, patientTreatments } from '../data/dashboard'

const config = {
  patient: { title: 'Patient dashboard', icon: UserRound, subtitle: 'Your visits and dental care overview' },
  doctor: { title: 'Doctor dashboard', icon: Stethoscope, subtitle: 'Your clinic schedule and patient visits' },
  admin: { title: 'Admin dashboard', icon: ShieldCheck, subtitle: 'Clinic operations at a glance' },
}
const statusStyle = {
  Confirmed: 'bg-emerald-50 text-emerald-700',
  Completed: 'bg-blue-50 text-blue-700',
  Waiting: 'bg-amber-50 text-amber-700',
  Pending: 'bg-orange-50 text-orange-700',
}

export default function Dashboards() {
  const { role } = useParams()
  const navigate = useNavigate()
  const [active, setActive] = useState('overview')
  const [query, setQuery] = useState('')
  const [appointments, setAppointments] = useState(adminAppointments)
  const [notice, setNotice] = useState('')
  const stored = sessionStorage.getItem('doctorHealixDemoUser')
  const user = stored ? JSON.parse(stored) : null

  if (!config[role]) return <Navigate to="/login" replace/>
  if (!user || user.role !== role) return <Navigate to="/login" replace/>

  const current = config[role]
  const Icon = current.icon
  const signOut = () => { sessionStorage.removeItem('doctorHealixDemoUser'); navigate('/login') }
  const updateStatus = (id, status) => {
    setAppointments(rows => rows.map(row => row.id === id ? { ...row, status } : row))
    setNotice(`${id} updated to ${status} in this demo session.`)
  }

  const visiblePatients = adminPatients.filter(p => `${p.name} ${p.email}`.toLowerCase().includes(query.toLowerCase()))
  const visibleAppointments = (role === 'patient' ? patientAppointments : role === 'doctor' ? doctorAppointments : appointments)
    .filter(a => `${a.id} ${a.patient || ''} ${a.service}`.toLowerCase().includes(query.toLowerCase()))

  return <div className="min-h-[80vh] bg-[#F3F7FF]">
    <div className="container py-7 sm:py-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
        <div><p className="eyebrow"><Icon size={15}/> {role} portal</p><h1 className="text-2xl sm:text-3xl font-extrabold text-[#102d59] mt-2">{current.title}</h1><p className="muted text-sm mt-1">{current.subtitle}</p></div>
        <div className="flex items-center gap-3"><div className="text-right hidden sm:block"><b className="block text-sm text-[#102d59]">{user.name}</b><span className="text-xs text-slate-500 capitalize">{role} account · Demo</span></div><button onClick={signOut} className="btn btn-light !py-3"><LogOut size={16}/> Sign out</button></div>
      </div>

      <div className="grid lg:grid-cols-[230px_1fr] gap-6 items-start">
        <aside className="card p-3">
          <div className="px-3 py-3 mb-2 flex items-center gap-3"><span className="w-10 h-10 rounded-xl bg-blue-50 text-brand grid place-items-center"><HeartPulse/></span><div><b className="text-sm text-[#102d59]">Doctor Healix</b><p className="text-xs text-slate-500">Care portal</p></div></div>
          <nav className="grid grid-cols-2 lg:grid-cols-1 gap-1">
            <NavButton active={active === 'overview'} onClick={() => setActive('overview')} icon={<LayoutDashboard size={17}/>} label="Overview"/>
            {role !== 'patient' && <NavButton active={active === 'appointments'} onClick={() => setActive('appointments')} icon={<CalendarDays size={17}/>} label="Appointments"/>}
            {role === 'patient' && <NavButton active={active === 'appointments'} onClick={() => setActive('appointments')} icon={<CalendarDays size={17}/>} label="My appointments"/>}
            {role === 'patient' && <NavButton active={active === 'records'} onClick={() => setActive('records')} icon={<FileText size={17}/>} label="Treatment records"/>}
            {role === 'doctor' && <NavButton active={active === 'patients'} onClick={() => setActive('patients')} icon={<Users size={17}/>} label="My patients"/>}
            {role === 'admin' && <NavButton active={active === 'patients'} onClick={() => setActive('patients')} icon={<Users size={17}/>} label="Patients"/>}
            {role === 'admin' && <NavButton active={active === 'team'} onClick={() => setActive('team')} icon={<Stethoscope size={17}/>} label="Doctors & staff"/>}
          </nav>
          <div className="hidden lg:block mt-5 p-4 rounded-xl bg-[#F3F7FF]"><p className="text-xs text-slate-500 leading-5">Sample dashboard only. Actions and records reset when this demo session ends.</p></div>
        </aside>

        <div className="min-w-0 space-y-6">
          {notice && <div role="status" className="bg-emerald-50 border border-emerald-100 text-emerald-800 rounded-xl p-3 text-sm flex justify-between gap-3"><span>{notice}</span><button onClick={() => setNotice('')} className="font-bold">Dismiss</button></div>}
          {active === 'overview' && <Overview role={role} user={user} setActive={setActive} appointments={appointments}/>}
          {active === 'appointments' && <section className="card p-5 sm:p-7"><div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3"><div><h2 className="text-xl font-extrabold text-[#102d59]">Appointments</h2><p className="muted text-sm">Demo appointment list</p></div><SearchBox query={query} setQuery={setQuery}/></div><div className="overflow-x-auto mt-5"><table className="w-full text-sm min-w-[650px]"><thead><tr className="text-left text-slate-500 border-b"><th className="py-3 pr-3">Reference</th>{role !== 'patient' && <th className="py-3 pr-3">Patient</th>}<th className="py-3 pr-3">Service</th><th className="py-3 pr-3">Date & time</th><th className="py-3 pr-3">Status</th>{role === 'admin' && <th className="py-3">Action</th>}</tr></thead><tbody>{visibleAppointments.map(a => <tr key={a.id} className="border-b border-slate-100"><td className="py-4 pr-3 font-bold text-brand">{a.id}</td>{role !== 'patient' && <td className="py-4 pr-3">{a.patient}</td>}<td className="py-4 pr-3">{a.service}</td><td className="py-4 pr-3 whitespace-nowrap">{a.date}, {a.time}</td><td className="py-4 pr-3"><Status value={a.status}/></td>{role === 'admin' && <td className="py-4"><select aria-label={`Update ${a.id} status`} className="form-control !py-2 min-w-28" value={a.status} onChange={e => updateStatus(a.id, e.target.value)}><option>Pending</option><option>Confirmed</option><option>Waiting</option><option>Completed</option></select></td>}</tr>)}</tbody></table>{visibleAppointments.length === 0 && <p className="muted text-sm py-8 text-center">No matching appointments.</p>}</div></section>}
          {active === 'records' && <section className="card p-5 sm:p-7"><h2 className="text-xl font-extrabold text-[#102d59]">Treatment records</h2><p className="muted text-sm">Sample records for this demo patient.</p><div className="mt-5 space-y-3">{patientTreatments.map((t,i)=><div key={i} className="border border-slate-100 rounded-xl p-4 flex gap-3"><span className="w-10 h-10 rounded-xl bg-blue-50 text-brand grid place-items-center shrink-0"><FileText/></span><div className="flex-1"><b className="text-[#102d59]">{t.treatment}</b><p className="text-xs text-slate-500 mt-1">{t.date}</p><p className="text-sm text-slate-600 mt-2">{t.notes}</p></div><Status value={t.status}/></div>)}</div><p className="text-xs muted mt-4">These are fictional sample entries, not clinical advice or actual medical records.</p></section>}
          {active === 'patients' && <section className="card p-5 sm:p-7"><div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3"><div><h2 className="text-xl font-extrabold text-[#102d59]">{role === 'doctor' ? 'My patients' : 'Patient directory'}</h2><p className="muted text-sm">Fictional sample patient list</p></div><SearchBox query={query} setQuery={setQuery}/></div><div className="overflow-x-auto mt-5"><table className="w-full text-sm min-w-[540px]"><thead><tr className="text-left text-slate-500 border-b"><th className="py-3">Patient</th><th className="py-3">Email</th><th className="py-3">Visits</th><th className="py-3">Joined</th></tr></thead><tbody>{visiblePatients.map(p=><tr key={p.email} className="border-b border-slate-100"><td className="py-4 font-bold text-[#102d59]">{p.name}</td><td className="py-4">{p.email}</td><td className="py-4">{p.visits}</td><td className="py-4">{p.joined}</td></tr>)}</tbody></table></div></section>}
          {active === 'team' && <section className="card p-5 sm:p-7"><h2 className="text-xl font-extrabold text-[#102d59]">Doctors & staff</h2><p className="muted text-sm">Sample team directory. Replace with verified clinic team details.</p><div className="grid sm:grid-cols-2 gap-3 mt-5"><TeamCard name="Dr. Demo" role="Dentist" email="doctor@doctorhealix.demo"/><TeamCard name="Clinic Admin" role="Administrator" email="admin@doctorhealix.demo"/></div></section>}
        </div>
      </div>
      <p className="text-xs text-slate-500 text-center mt-7">Demo portal only · Not connected to a live clinic database or authentication service.</p>
    </div>
  </div>
}

function NavButton({active,onClick,icon,label}) { return <button onClick={onClick} className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-bold text-left ${active ? 'bg-[#0B3D91] text-white' : 'text-slate-600 hover:bg-blue-50'}`}>{icon}{label}</button> }
function SearchBox({query,setQuery}) { return <label className="relative block"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/><input className="form-control !pl-9 !py-2.5 sm:w-60" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search..."/></label> }
function Status({value}) { return <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-bold whitespace-nowrap ${statusStyle[value] || 'bg-slate-100 text-slate-600'}`}>{value}</span> }
function TeamCard({name,role,email}) { return <div className="border border-slate-100 rounded-xl p-4 flex items-center gap-3"><span className="w-11 h-11 rounded-full bg-blue-50 text-brand grid place-items-center"><Stethoscope/></span><div><b className="text-[#102d59]">{name}</b><p className="text-xs text-slate-500">{role}</p><p className="text-xs text-slate-500">{email}</p></div></div> }

function Overview({role,user,setActive,appointments}) {
  const cards = role === 'patient'
    ? [{label:'Upcoming visits',value:'1',icon:CalendarDays},{label:'Completed visits',value:'2',icon:CheckCircle2},{label:'Treatment records',value:'2',icon:FileText}]
    : role === 'doctor'
    ? [{label:"Today's appointments",value:'3',icon:CalendarDays},{label:'Patients in sample list',value:'4',icon:Users},{label:'Waiting',value:'1',icon:Clock3}]
    : [{label:'Total patients',value:'4',icon:Users},{label:'Appointments',value:String(appointments.length),icon:CalendarDays},{label:'Pending requests',value:String(appointments.filter(a=>a.status==='Pending').length),icon:CircleAlert}]
  const list = role === 'patient' ? patientAppointments.slice(0,2) : role === 'doctor' ? doctorAppointments.slice(0,3) : appointments.slice(0,4)
  return <>
    <div className="rounded-2xl bg-[#0B3D91] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5"><div><p className="text-sm text-blue-200">Good day,</p><h2 className="text-2xl font-extrabold mt-1">{user.name}</h2><p className="text-sm text-blue-100 mt-2">Here is your {role} portal summary.</p></div>{role === 'patient' && <Link to="/appointment" className="btn bg-white text-brand">Request a visit <ArrowUpRight size={16}/></Link>}</div>
    <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">{cards.map((c,i)=>{const CardIcon=c.icon;return <div className="card p-5" key={i}><span className="w-10 h-10 rounded-xl bg-blue-50 text-brand grid place-items-center"><CardIcon size={20}/></span><p className="text-sm text-slate-500 mt-4">{c.label}</p><p className="text-3xl font-extrabold text-[#102d59] mt-1">{c.value}</p></div>})}</div>
    <section className="card p-5 sm:p-7"><div className="flex items-center justify-between gap-3"><div><h3 className="text-lg font-extrabold text-[#102d59]">Recent appointments</h3><p className="muted text-sm">A quick look at sample visits</p></div><button onClick={()=>setActive('appointments')} className="text-sm font-extrabold text-brand">View all</button></div><div className="mt-4 space-y-3">{list.map(a=><div key={a.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-3 border-b border-slate-100 last:border-0"><div><b className="text-sm text-[#102d59]">{a.service}</b><p className="text-xs text-slate-500 mt-1">{a.id}{a.patient ? ` · ${a.patient}` : ''} · {a.date} at {a.time}</p></div><Status value={a.status}/></div>)}</div></section>
  </>
}
