import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import BeforeAfter from './pages/BeforeAfter'
import Blogs from './pages/Blogs'
import Contact from './pages/Contact'
import Appointment from './pages/Appointment'
import Login from './pages/Login'
import Dashboards from './pages/Dashboards'
import NotFound from './pages/NotFound'

export default function App(){return <Layout><Routes>
 <Route path="/" element={<Home/>}/>
 <Route path="/about" element={<About/>}/>
 <Route path="/services" element={<Services/>}/>
 <Route path="/services/:slug" element={<Services/>}/>
 <Route path="/before-after" element={<BeforeAfter/>}/>
 <Route path="/blogs" element={<Blogs/>}/>
 <Route path="/blogs/:slug" element={<Blogs/>}/>
 <Route path="/contact" element={<Contact/>}/>
 <Route path="/appointment" element={<Appointment/>}/>
 <Route path="/login" element={<Login/>}/>
 <Route path="/dashboard/:role" element={<Dashboards/>}/>
 <Route path="*" element={<NotFound/>}/>
</Routes></Layout>}
