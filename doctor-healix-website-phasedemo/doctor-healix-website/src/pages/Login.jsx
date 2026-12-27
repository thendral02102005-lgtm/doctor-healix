import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { HeartPulse, UserRound, Stethoscope, ShieldCheck, Eye, EyeOff, ArrowLeft, LockKeyhole } from 'lucide-react'
import { demoAccounts } from '../data/dashboard'

const roles = [
  { id: 'patient', label: 'Patient', icon: UserRound, description: 'Appointments and treatment records' },
  { id: 'doctor', label: 'Doctor', icon: Stethoscope, description: 'Schedule and patient visits' },
  { id: 'admin', label: 'Admin', icon: ShieldCheck, description: 'Clinic operations and overview' },
]

export default function Login() {
  const [role, setRole] = useState('patient')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const fillDemo = () => {
    setEmail(demoAccounts[role].email)
    setPassword(demoAccounts[role].password)
    setError('')
  }

  const submit = (event) => {
    event.preventDefault()
    setError('')
    // Mock-only sign-in. Supabase authentication is intentionally deferred to Phase 4.
    if (email.trim().toLowerCase() !== demoAccounts[role].email || password !== demoAccounts[role].password) {
      setError('The demo email or password does not match this selected role. Use the demo credentials below.')
      return
    }
    sessionStorage.setItem('doctorHealixDemoUser', JSON.stringify({ role, name: demoAccounts[role].name, email }))
    navigate(`/dashboard/${role}`)
  }

  const selected = roles.find(item => item.id === role)
  return <section className="min-h-[78vh] py-12 sm:py-16 px-4 bg-gradient-to-br from-[#eaf2ff] via-[#f7faff] to-[#e8f1ff]">
    <div className="max-w-5xl mx-auto grid lg:grid-cols-2 bg-white rounded-[28px] overflow-hidden shadow-[0_25px_70px_#173a6d18]">
      <div className="p-7 sm:p-10 lg:p-12">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-brand font-bold mb-8"><ArrowLeft size={16}/> Back to website</Link>
        <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-blue-50 text-brand"><HeartPulse size={25}/></span>
        <p className="eyebrow mt-6">Secure portal access</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#102d59] mt-2">Welcome back</h1>
        <p className="muted mt-3">Choose your portal and sign in to continue.</p>

        <div className="grid grid-cols-3 gap-2 mt-7" role="group" aria-label="Choose portal">
          {roles.map(item => {
            const Icon = item.icon
            return <button type="button" key={item.id} onClick={() => { setRole(item.id); setEmail(''); setPassword(''); setError('') }} className={`rounded-xl border p-3 text-center transition ${role === item.id ? 'border-brand bg-blue-50 text-brand ring-2 ring-blue-100' : 'border-slate-200 text-slate-500 hover:border-blue-200'}`}>
              <Icon size={21} className="mx-auto mb-2"/><span className="text-xs sm:text-sm font-extrabold">{item.label}</span>
            </button>
          })}
        </div>
        <p className="text-xs muted mt-3">{selected.description}</p>

        <form onSubmit={submit} className="mt-6 space-y-4">
          <label className="block"><span className="text-sm font-bold text-[#263b59]">Email address</span><input className="form-control mt-2" type="email" autoComplete="username" placeholder="Enter your demo email" value={email} onChange={e => setEmail(e.target.value)} required/></label>
          <label className="block"><span className="text-sm font-bold text-[#263b59]">Password</span><span className="relative block mt-2"><input className="form-control pr-12" type={showPassword ? 'text' : 'password'} autoComplete="current-password" placeholder="Enter password" value={password} onChange={e => setPassword(e.target.value)} required/><button type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(v => !v)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">{showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}</button></span></label>
          {error && <p role="alert" className="text-sm text-red-700 bg-red-50 rounded-xl p-3">{error}</p>}
          <button className="btn btn-primary w-full" type="submit">Sign in to {selected.label} portal <LockKeyhole size={16}/></button>
        </form>
        <p className="text-center text-sm text-slate-500 mt-5">New patient? <Link to="/appointment" className="font-extrabold text-brand">Request an appointment</Link></p>
      </div>

      <div className="bg-[#0B3D91] text-white p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
        <div>
          <p className="text-xs uppercase tracking-[.2em] text-blue-200 font-extrabold">Doctor Healix Dentist</p>
          <h2 className="text-3xl font-extrabold leading-tight mt-5">Your dental care, in one place.</h2>
          <p className="text-blue-100 leading-7 mt-4">Access appointments, visit information and clinic tools through the appropriate portal.</p>
          <div className="mt-9 space-y-5">
            {roles.map(item => { const Icon = item.icon; return <div className="flex gap-4 items-center" key={item.id}><span className="w-11 h-11 rounded-xl bg-white/10 grid place-items-center"><Icon size={21}/></span><div><b>{item.label} portal</b><p className="text-sm text-blue-200 mt-1">{item.description}</p></div></div> })}
          </div>
        </div>
        <div className="mt-10 rounded-2xl bg-white/10 border border-white/15 p-4 text-sm text-blue-100"><b className="text-white">Demo environment</b><br/>This is a sample interface with mock accounts and mock records. It is not connected to clinic systems.</div>
      </div>
    </div>
  </section>
}
