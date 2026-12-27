import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarDays, Clock3, CheckCircle2, ShieldCheck, ArrowLeft, Info } from 'lucide-react'
import { services } from '../data/services'
import SectionHeading from '../components/SectionHeading'

const timeSlots = ['10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM', '07:00 PM']

function todayLocal() {
  const now = new Date()
  const offset = now.getTimezoneOffset()
  return new Date(now.getTime() - offset * 60000).toISOString().slice(0, 10)
}

const initialForm = {
  fullName: '', phone: '', email: '', service: '', preferredDate: '',
  preferredTime: '', visitType: 'New patient', notes: '', consent: false,
}

export default function Appointment() {
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [reference, setReference] = useState('')

  const selectedDate = useMemo(() => form.preferredDate ? new Date(`${form.preferredDate}T12:00:00`) : null, [form.preferredDate])
  const sundaySelected = selectedDate?.getDay() === 0

  const update = (event) => {
    const { name, value, type, checked } = event.target
    setForm(current => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
  }

  const submit = (event) => {
    event.preventDefault()
    setError('')
    if (!form.preferredDate || !form.preferredTime || !form.service) {
      setError('Please choose a date, time and service to continue.')
      return
    }
    if (!form.consent) {
      setError('Please confirm that you agree to be contacted about this appointment request.')
      return
    }
    // Phase 2 is a front-end demonstration. No personal data is sent or stored.
    setReference(`DH-${Date.now().toString().slice(-6)}`)
    setSubmitted(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (submitted) return <section className="section min-h-[65vh]">
    <div className="container max-w-2xl">
      <div className="card p-7 sm:p-10 text-center">
        <span className="mx-auto w-16 h-16 rounded-full bg-emerald-50 text-emerald-700 grid place-items-center"><CheckCircle2 size={34}/></span>
        <p className="eyebrow justify-center mt-6">Request captured in this demo</p>
        <h1 className="section-title text-3xl">Thank you, {form.fullName.split(' ')[0]}!</h1>
        <p className="muted">Your appointment request preview is ready. This demo has not sent your details to the clinic, and your visit is not booked yet.</p>
        <div className="text-left rounded-2xl bg-[#F3F7FF] p-5 sm:p-6 mt-7 space-y-3">
          <div className="flex justify-between gap-3 text-sm"><span className="muted">Demo reference</span><b>{reference}</b></div>
          <div className="flex justify-between gap-3 text-sm"><span className="muted">Patient</span><b>{form.fullName}</b></div>
          <div className="flex justify-between gap-3 text-sm"><span className="muted">Service</span><b className="text-right">{services.find(s => s.slug === form.service)?.title || form.service}</b></div>
          <div className="flex justify-between gap-3 text-sm"><span className="muted">Preferred date</span><b>{new Date(`${form.preferredDate}T12:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</b></div>
          <div className="flex justify-between gap-3 text-sm"><span className="muted">Preferred time</span><b>{form.preferredTime}</b></div>
          <div className="flex justify-between gap-3 text-sm"><span className="muted">Phone</span><b>{form.phone}</b></div>
        </div>
        <p className="text-xs muted mt-5">A real confirmation workflow, clinic-side availability check and secure database storage will be connected in Phase 4.</p>
        <div className="flex flex-col sm:flex-row justify-center gap-3 mt-7">
          <button className="btn btn-primary" onClick={() => { setForm(initialForm); setSubmitted(false); setReference('') }}>Make another request</button>
          <Link to="/" className="btn btn-light">Back to home</Link>
        </div>
      </div>
    </div>
  </section>

  return <>
    <section className="page-hero">
      <div className="container">
        <span className="eyebrow"><CalendarDays size={15}/> Appointment booking</span>
        <h1 className="section-title">Let's plan your dental visit.</h1>
        <p className="muted max-w-2xl">Share your details and preferred visit time. Our clinic team can use these details to follow up once the booking system is connected.</p>
      </div>
    </section>
    <section className="section">
      <div className="container grid lg:grid-cols-[1fr_340px] gap-8 items-start">
        <form onSubmit={submit} className="card p-6 sm:p-9 space-y-7">
          <div>
            <h2 className="text-xl font-extrabold text-[#102d59]">Patient details</h2>
            <p className="muted text-sm mt-1">Fields marked * are required.</p>
            <div className="grid sm:grid-cols-2 gap-5 mt-5">
              <Field label="Full name *"><input className="form-control" name="fullName" value={form.fullName} onChange={update} placeholder="Enter your full name" autoComplete="name" required minLength="2"/></Field>
              <Field label="Mobile number *"><input className="form-control" name="phone" type="tel" value={form.phone} onChange={update} placeholder="10-digit mobile number" autoComplete="tel" pattern="[6-9][0-9]{9}" title="Enter a valid 10-digit Indian mobile number" required/></Field>
              <Field label="Email address (optional)"><input className="form-control" name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" autoComplete="email"/></Field>
              <Field label="Patient type *"><select className="form-control" name="visitType" value={form.visitType} onChange={update}><option>New patient</option><option>Existing patient</option></select></Field>
            </div>
          </div>
          <div className="border-t border-slate-100 pt-6">
            <h2 className="text-xl font-extrabold text-[#102d59]">Appointment preferences</h2>
            <div className="grid sm:grid-cols-2 gap-5 mt-5">
              <Field label="Treatment / service *"><select className="form-control" name="service" value={form.service} onChange={update} required><option value="">Select a service</option>{services.map(s => <option key={s.slug} value={s.slug}>{s.title}</option>)}<option value="General dental consultation">General dental consultation</option><option value="Not sure yet">Not sure yet</option></select></Field>
              <Field label="Preferred date *"><input className="form-control" type="date" name="preferredDate" min={todayLocal()} value={form.preferredDate} onChange={update} required/></Field>
              <Field label="Preferred time *"><select className="form-control" name="preferredTime" value={form.preferredTime} onChange={update} required><option value="">Choose a time</option>{(sundaySelected ? ['By appointment – clinic to confirm'] : timeSlots).map(t => <option key={t}>{t}</option>)}</select></Field>
              <Field label="Anything we should know?"><textarea className="form-control" name="notes" rows="3" value={form.notes} onChange={update} placeholder="Briefly describe your concern (optional)"/></Field>
            </div>
            {sundaySelected && <p className="text-sm text-amber-800 bg-amber-50 rounded-xl p-3 mt-4">Sunday visits are by appointment only. The clinic will need to confirm availability.</p>}
          </div>
          <div className="border-t border-slate-100 pt-6">
            <label className="flex items-start gap-3 text-sm text-slate-600"><input className="mt-1 accent-[#0B3D91]" type="checkbox" name="consent" checked={form.consent} onChange={update}/><span>I agree that Doctor Healix Dentist may contact me about this appointment request. I understand this demo form does not transmit or store my information.</span></label>
            {error && <p role="alert" className="text-sm text-red-700 font-semibold mt-4">{error}</p>}
            <button type="submit" className="btn btn-primary w-full sm:w-auto mt-5">Review appointment request <CalendarDays size={17}/></button>
          </div>
        </form>
        <aside className="space-y-5">
          <div className="card p-6">
            <span className="w-11 h-11 rounded-xl bg-blue-50 text-brand grid place-items-center"><Clock3/></span>
            <h3 className="font-extrabold text-[#102d59] text-lg mt-4">Clinic hours</h3>
            <p className="muted text-sm mt-2">Monday–Saturday</p><p className="font-bold text-[#102d59]">10:00 AM–8:00 PM</p>
            <p className="muted text-sm mt-3">Sunday</p><p className="font-bold text-[#102d59]">By appointment</p>
            <p className="text-xs muted mt-4">Your selected time is a preference, not a live availability confirmation.</p>
          </div>
          <div className="card p-6">
            <span className="w-11 h-11 rounded-xl bg-blue-50 text-brand grid place-items-center"><ShieldCheck/></span>
            <h3 className="font-extrabold text-[#102d59] text-lg mt-4">Your information</h3>
            <p className="muted text-sm mt-2">This phase runs entirely in your browser. Do not enter real patient or medical information until secure backend storage and privacy controls are implemented.</p>
          </div>
          <div className="rounded-2xl bg-[#0B3D91] text-white p-6">
            <Info size={22}/><h3 className="font-extrabold mt-3">Need help?</h3><p className="text-blue-100 text-sm mt-2">For urgent dental concerns, contact the clinic directly using the verified phone number once it is added to the website.</p>
            <Link to="/contact" className="inline-flex items-center gap-2 underline text-sm font-bold mt-4"><ArrowLeft size={15}/> Contact page</Link>
          </div>
        </aside>
      </div>
    </section>
  </>
}

function Field({ label, children }) {
  return <label className="block"><span className="block text-sm font-bold text-[#263b59] mb-2">{label}</span>{children}</label>
}
