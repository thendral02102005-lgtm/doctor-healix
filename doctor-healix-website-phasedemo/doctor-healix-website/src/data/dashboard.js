export const demoAccounts = {
  patient: { email: 'patient@doctorhealix.demo', password: 'demo123', name: 'Arun Kumar' },
  doctor: { email: 'doctor@doctorhealix.demo', password: 'demo123', name: 'Dr. Demo' },
  admin: { email: 'admin@doctorhealix.demo', password: 'demo123', name: 'Clinic Admin' },
}

export const patientAppointments = [
  { id: 'APT-1024', service: 'Dental consultation', doctor: 'Dr. Demo', date: '12 Jan 2027', time: '10:30 AM', status: 'Confirmed' },
  { id: 'APT-0981', service: 'Teeth cleaning', doctor: 'Dr. Demo', date: '18 Dec 2026', time: '11:00 AM', status: 'Completed' },
  { id: 'APT-0942', service: 'Dental check-up', doctor: 'Dr. Demo', date: '02 Dec 2026', time: '04:00 PM', status: 'Completed' },
]

export const patientTreatments = [
  { date: '18 Dec 2026', treatment: 'Scaling and polishing', notes: 'Routine cleaning record – demo entry', status: 'Completed' },
  { date: '02 Dec 2026', treatment: 'Dental examination', notes: 'Initial examination – demo entry', status: 'Completed' },
]

export const doctorAppointments = [
  { id: 'APT-1024', patient: 'Arun Kumar', service: 'Dental consultation', date: 'Today', time: '10:30 AM', status: 'Confirmed' },
  { id: 'APT-1025', patient: 'Meena S', service: 'Root canal consultation', date: 'Today', time: '11:30 AM', status: 'Waiting' },
  { id: 'APT-1026', patient: 'Karthik R', service: 'Teeth cleaning', date: 'Today', time: '12:30 PM', status: 'Confirmed' },
  { id: 'APT-1027', patient: 'Priya M', service: 'Tooth extraction review', date: 'Tomorrow', time: '10:00 AM', status: 'Confirmed' },
]

export const adminAppointments = [
  ...doctorAppointments,
  { id: 'APT-1028', patient: 'Sanjay P', service: 'Dental check-up', date: 'Tomorrow', time: '11:00 AM', status: 'Pending' },
]

export const adminPatients = [
  { name: 'Arun Kumar', email: 'arun@example.demo', joined: '10 Dec 2026', visits: 3 },
  { name: 'Meena S', email: 'meena@example.demo', joined: '14 Dec 2026', visits: 1 },
  { name: 'Karthik R', email: 'karthik@example.demo', joined: '18 Dec 2026', visits: 2 },
  { name: 'Priya M', email: 'priya@example.demo', joined: '20 Dec 2026', visits: 4 },
]
