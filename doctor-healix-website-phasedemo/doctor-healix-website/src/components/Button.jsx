import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
export default function Button({ to='/appointment', children='Book Appointment', light=false, className='' }) {
  return <Link to={to} className={`btn ${light?'btn-light':'btn-primary'} ${className}`}>{children}<ArrowRight size={17}/></Link>
}
