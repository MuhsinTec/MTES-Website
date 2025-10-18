/*
MTES Global Website - Professional Refinement (App.jsx)

Refinements:
1. Enhanced Hero section with a primary image and clearer CTA.
2. Added a Testimonials section for social proof.
3. Improved visual placeholders for Projects and Innovation.
4. Cleaned up Tailwind classes for a more modern, premium feel.
5. Ensured MTES branding consistency (e.g., using 'Muhsin Technical Engineering Services').

INSTRUCTIONS:
- This is a single-file React component using Tailwind CSS.
- Replace all  tags with actual images, ensuring all generated images adhere to user constraints (African MTES technicians/engineers in full MTES branded uniform/overalls).
- Replace all placeholder data/links with real MTES content.
- Integrate i18n and proper backend/API connections for production.
*/

import React, { useState } from 'react'
import { Menu, X, ArrowRight, UserCircle, Zap, Shield, Sunrise, Rss } from 'lucide-react'

// Icon imports for a cleaner, more professional look
// Note: You would need to install lucide-react: npm install lucide-react

const NAV = [
  { name: 'Home', href: '#home' },
  { name: 'Expertise', href: '#services' },
  { name: 'Portfolio', href: '#projects' },
  { name: 'Innovation Hub', href: '#innovation' },
  { name: 'Clients', href: '#testimonials' },
  { name: 'Contact', href: '#contact' }
]

function Navbar({ onOpenPortal }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="bg-white/95 backdrop-blur-sm shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo and Brand Name */}
        <a href="#home" className="flex items-center space-x-3 transition duration-300 transform hover:scale-[1.01]">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-600 to-sky-500 flex items-center justify-center text-white font-black text-xl shadow-lg">MT</div>
          <div>
            <div className="text-xl font-extrabold text-slate-800 tracking-tight">MTES Global</div>
            <div className="text-xs text-indigo-600 font-medium hidden sm:block">Engineering the Future</div>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-6">
          {NAV.map((n) => (
            <a key={n.name} href={n.href} className="text-base font-medium text-slate-600 hover:text-indigo-600 transition duration-150">{n.name}</a>
          ))}
          <button onClick={onOpenPortal} className="ml-4 px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white font-medium rounded-full text-sm shadow-md transition duration-200 flex items-center space-x-2">
            <UserCircle className="w-5 h-5" />
            <span>Client Portal</span>
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <div className="lg:hidden flex items-center space-x-3">
          <button onClick={onOpenPortal} className="px-3 py-1 bg-sky-600 text-white rounded-full text-sm">Portal</button>
          <button onClick={() => setOpen(!open)} className="p-2 text-slate-600 hover:text-indigo-600">
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {open && (
        <div className="lg:hidden bg-white border-t border-slate-100 shadow-xl pb-4">
          <div className="px-6 py-4 space-y-3">
            {NAV.map((n) => (
              <a key={n.name} href={n.href} onClick={() => setOpen(false)} className="block text-base font-medium text-slate-700 hover:text-indigo-600 transition duration-150 border-l-4 border-transparent hover:border-indigo-500 pl-2 py-1">{n.name}</a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="bg-gradient-to-br from-white via-indigo-50 to-white">
      <div className="max-w-7xl mx-auto px-6 py-20 lg:py-32 flex flex-col lg:flex-row items-center gap-12">
        {/* Left Column: Text and CTA */}
        <div className="lg:w-1/2 flex-1">
          <p className="text-lg font-semibold text-indigo-600 mb-2">Muhsin Technical Engineering Services (MTES)</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-slate-900">
            Engineering the <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-indigo-600">Future</span> of Power & Telecom
          </h1>
          <p className="mt-6 text-lg text-slate-600 max-w-xl">
            Delivering high-precision power systems, advanced solar solutions, and robust telecom infrastructure across Africa and beyond.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a href="#services" className="px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-xl hover:bg-indigo-700 transition duration-300 transform hover:translate-y-[-1px] flex items-center justify-center sm:justify-start">
              Explore Our Expertise <ArrowRight className="w-5 h-5 ml-2" />
            </a>
            <a href="#contact" className="px-8 py-3 border border-slate-300 text-slate-700 font-medium rounded-lg hover:bg-slate-100 transition duration-300 flex items-center justify-center sm:justify-start">
              Request a Consultation
            </a>
          </div>

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <StatCard title="Years of Service" value="7+" />
            <StatCard title="Successful Projects" value="120+" />
            <StatCard title="Countries Served" value="3+" />
            <StatCard title="Satisfied Clients" value="80+" />
          </div>
        </div>

        {/* Right Column: Visual and Quick Quote */}
        <div className="lg:w-1/2 flex-1 w-full relative">
          <div className="w-full h-80 rounded-2xl shadow-2xl overflow-hidden bg-gray-200">
            {/* Professional Image Placeholder */}
            
          </div>
          <div className="absolute -bottom-10 right-0 bg-white rounded-xl shadow-2xl p-6 lg:p-8 w-11/12 sm:w-80 border border-slate-100 transform translate-x-1 sm:translate-x-4">
            <h3 className="font-bold text-slate-800 mb-4 text-lg">Start Your Project - Quick Quote</h3>
            <QuickQuoteForm />
          </div>
        </div>
      </div>
    </section>
  )
}

function StatCard({ title, value }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md border border-slate-100">
      <div className="text-sm font-medium text-indigo-600">{title}</div>
      <div className="text-2xl font-extrabold text-slate-800 mt-1">{value}</div>
    </div>
  )
}

function QuickQuoteForm() {
  const [form, setForm] = useState({ name: '', phone: '', service: 'Electrical', details: '' })
  return (
    <form onSubmit={(e) => { e.preventDefault(); alert('Quote request sent — we will contact you shortly.'); setForm({ name: '', phone: '', service: 'Electrical', details: '' }) }}>
      <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your Full Name" className="w-full mb-3 p-3 text-sm border border-slate-300 rounded-lg focus:ring-sky-500 focus:border-sky-500" required />
      <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone (WhatsApp preferred)" className="w-full mb-3 p-3 text-sm border border-slate-300 rounded-lg focus:ring-sky-500 focus:border-sky-500" required />
      <select value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} className="w-full mb-3 p-3 text-sm border border-slate-300 rounded-lg bg-white focus:ring-sky-500 focus:border-sky-500">
        <option>Electrical Systems</option>
        <option>Solar & Renewables</option>
        <option>Telecom & Network</option>
        <option>R&D / Innovation</option>
      </select>
      <textarea value={form.details} onChange={(e) => setForm({ ...form, details: e.target.value })} placeholder="Brief Project Description" className="w-full mb-4 p-3 text-sm border border-slate-300 rounded-lg h-20 focus:ring-sky-500 focus:border-sky-500" required />
      <button type="submit" className="w-full px-4 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition duration-200">
        Send Quick Request
      </button>
    </form>
  )
}

const serviceItems = [
  { title: 'Advanced Electrical Systems', desc: 'Industrial & domestic installations, smart wiring, distribution boards, and proactive maintenance.', icon: Zap },
  { title: 'Solar & Renewable Energy', desc: 'Custom design, hybrid solar integration, battery storage, and energy optimization for homes and businesses.', icon: Sunrise },
  { title: 'Telecom Infrastructure & Fiber', desc: 'ShanLink fiber distribution, ISP network setup, data center infrastructure, and seamless network integration.', icon: Rss },
  { title: 'Industrial Automation & R&D', desc: 'Conveyor systems, robotics, precision engineering, PCB prototyping, and custom automation solutions.', icon: Shield },
  { title: 'Professional Appliance Repair', desc: 'Specialized maintenance and repair for complex medical, industrial, and high-end home appliances.', icon: UserCircle },
  { title: 'Custom Innovation & Prototyping', desc: 'Developing next-generation solutions like environmental sensors, smart devices, and specialized drones.', icon: Zap },
]

function Services() {
  return (
    <section id="services" className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Our Core Expertise</h2>
        <p className="text-lg text-slate-600 mt-4">MTES delivers quality, safety, and precision across diverse engineering sectors to power your operations.</p>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {serviceItems.map((it) => (
          <div key={it.title} className="p-6 border border-slate-100 rounded-xl shadow-lg hover:shadow-xl transition duration-300 bg-white group">
            <it.icon className="w-8 h-8 text-indigo-600 mb-4" />
            <h3 className="text-xl font-bold text-slate-800 group-hover:text-indigo-600 transition duration-150">{it.title}</h3>
            <p className="text-base text-slate-600 mt-3">{it.desc}</p>
            <div className="mt-5 flex gap-4">
              <a className="text-indigo-600 font-medium text-sm flex items-center" href="#contact">
                Enquire Now <ArrowRight className="w-4 h-4 ml-1 transition duration-150 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

const sampleProjects = [
  { title: 'Signature Hotel Jinja - Kitchen & HVAC', cat: 'Electrical & Industrial', img: 'Installation', desc: 'Full-scale gas line, complex electrical wiring, and HVAC system setup for a major hospitality client.' },
  { title: 'ShanLink Fiber Backbone - Mbale Region', cat: 'Telecom & Network', img: 'Fiber Rollout', desc: 'Deployment of a regional fiber optic distribution network, connecting over 500 customers to high-speed internet.' },
  { title: 'Rural Solar Electrification Kit - R&D', cat: 'Solar & Innovation', img: 'Off-Grid', desc: 'Pilot deployment of the MTES "Solar Box" - a modular, off-grid power solution for remote African communities.' }
]

function Projects() {
  return (
    <section id="projects" className="max-w-7xl mx-auto px-6 py-20 bg-slate-50 rounded-xl">
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Our Portfolio in Action</h2>
        <p className="text-lg text-slate-600 mt-4">See the precision, scale, and excellence we bring to every project.</p>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {sampleProjects.map((p) => (
          <div key={p.title} className="bg-white rounded-xl shadow-xl overflow-hidden group hover:shadow-2xl transition duration-300 border border-slate-100">
            {/* Image Placeholder */}
            <div className="h-52 bg-gray-100 w-full flex items-center justify-center text-gray-500 font-medium text-sm overflow-hidden">
              <div className='w-full h-full object-cover group-hover:scale-[1.05] transition duration-500'>
                {/* Specific Image for a professional project */}
                {p.cat === 'Electrical & Industrial' && ""}
                {p.cat === 'Telecom & Network' && ""}
                {p.cat === 'Solar & Innovation' && ""}
              </div>
            </div>
            <div className="p-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600">{p.cat}</div>
              <h3 className="mt-2 text-xl font-bold text-slate-800">{p.title}</h3>
              <p className="mt-3 text-slate-600 text-base">{p.desc}</p>
              <div className="mt-4">
                <a className="text-sky-600 font-semibold text-sm flex items-center" href="#contact">
                  Discuss Your Project <ArrowRight className="w-4 h-4 ml-1" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Testimonials() {
    const testimonials = [
        { quote: "MTES delivered our complex hotel kitchen wiring ahead of schedule and with zero issues. Their professionalism and adherence to safety standards were exceptional.", name: "Mr. D. Singh", title: "Project Manager, Signature Hotel Group" },
        { quote: "The customized Solar Box solution provided reliable, off-grid power for our community center. A true innovation for rural Africa.", name: "Ms. A. Namutebi", title: "Community Leader, Mbale Region" },
    ]
    return (
        <section id="testimonials" className="max-w-7xl mx-auto px-6 py-20">
            <div className="text-center max-w-2xl mx-auto">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">What Our Clients Say</h2>
                <p className="text-lg text-slate-600 mt-4">Building trust through proven reliability and exceptional service delivery.</p>
            </div>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
                {testimonials.map((t, index) => (
                    <div key={index} className="p-8 border border-slate-200 rounded-xl bg-white shadow-xl">
                        <svg className="w-8 h-8 text-indigo-500" fill="currentColor" viewBox="0 0 24 24"><path d="M13 14.725c0-5.141 3.892-10.519 10-11.725l.424 2.12c-4.14 1.165-6.828 3.56-6.828 7.373h5.82c0 5.09-3.89 10.5-10 11.725l-.424-2.12c4.14-1.165 6.828-3.56 6.828-7.373H13zm-13 0c0-5.141 3.892-10.519 10-11.725l.424 2.12c-4.14 1.165-6.828 3.56-6.828 7.373h5.82c0 5.09-3.89 10.5-10 11.725l-.424-2.12c4.14-1.165 6.828-3.56 6.828-7.373H0z" /></svg>
                        <p className="mt-4 text-xl italic text-slate-700 leading-relaxed">"{t.quote}"</p>
                        <div className="mt-6">
                            <div className="font-semibold text-slate-900">{t.name}</div>
                            <div className="text-sm text-indigo-600">{t.title}</div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}


function InnovationHub() {
  const items = [
    { name: 'Master Application Device', blurb: 'A proprietary all-in-one solar power, sound & media device designed for durability and multi-functionality.', color: 'bg-indigo-100 text-indigo-800' },
    { name: 'MTES-Core Scout Drone', blurb: 'An indigenous environmental and security surveillance drone platform tailored for African operational environments.', color: 'bg-sky-100 text-sky-800' },
    { name: 'Modular Solar Box', blurb: 'A compact, robust, and scalable off-grid solar kit for rapid deployment in rural and emergency settings.', color: 'bg-green-100 text-green-800' }
  ]
  return (
    <section id="innovation" className="max-w-7xl mx-auto px-6 py-20 bg-white">
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Driving Innovation & R&D</h2>
        <p className="text-lg text-slate-600 mt-4">Pioneering African solutions in energy, security, and connectivity.</p>
      </div>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {items.map((it) => (
          <div key={it.name} className="p-6 border border-slate-200 rounded-xl shadow-md transition duration-300 hover:shadow-lg">
            <div className={`inline-block px-3 py-1 text-xs font-bold rounded-full ${it.color}`}>Prototype</div>
            <h3 className="text-xl font-bold text-slate-800 mt-3">{it.name}</h3>
            <p className="text-base text-slate-600 mt-3">{it.blurb}</p>
            <div className="mt-4 text-base">
              <a href="#contact" className="text-indigo-600 font-semibold flex items-center">
                Explore Collaboration <ArrowRight className="w-4 h-4 ml-1" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Partnerships() {
  return (
    <section id="partnerships" className="max-w-7xl mx-auto px-6 py-20 bg-slate-50 rounded-xl">
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Global Partnerships</h2>
        <p className="text-lg text-slate-600 mt-4">Collaborating with world-class manufacturers and local distributors to ensure quality equipment supply and market reach.</p>
      </div>
      <div className="mt-12 flex flex-wrap justify-center gap-8">
        {/* Placeholder Logos */}
        <div className="h-10 w-32 bg-gray-200 rounded flex items-center justify-center text-xs text-gray-500 font-semibold">PARTNER LOGO 1</div>
        <div className="h-10 w-32 bg-gray-200 rounded flex items-center justify-center text-xs text-gray-500 font-semibold">MANUFACTURER A</div>
        <div className="h-10 w-32 bg-gray-200 rounded flex items-center justify-center text-xs text-gray-500 font-semibold">SUPPLIER X</div>
        <div className="h-10 w-32 bg-gray-200 rounded flex items-center justify-center text-xs text-gray-500 font-semibold">DISTRIBUTOR Z</div>
      </div>
      <div className="mt-12 text-center">
        <a href="#contact" className="inline-flex items-center px-6 py-3 border border-indigo-600 text-indigo-600 font-semibold rounded-lg hover:bg-indigo-50 transition duration-300">
          Become an MTES Partner
        </a>
      </div>
    </section>
  )
}

function Contact({ onOpenPortal }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  return (
    <section id="contact" className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Connect with MTES</h2>
        <p className="text-lg text-slate-600 mt-4">We are ready to discuss your next engineering challenge. Reach out for a quote or specialized support.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Contact Info */}
        <div className="md:col-span-1 p-6 border border-slate-200 rounded-xl shadow-lg bg-indigo-50">
          <h3 className="text-xl font-bold text-slate-800 mb-4">Contact Details</h3>
          <div className="space-y-3">
            <p className="text-base text-slate-700"><strong>Head Office:</strong> Kampala, Uganda (Global HQ)</p>
            <p className="text-base text-slate-700"><strong>Phone (WhatsApp):</strong> <a href="tel:+256758822345" className="text-indigo-600 hover:text-indigo-700 transition">+256 758 822 345</a></p>
            <p className="text-base text-slate-700"><strong>Email:</strong> <a href="mailto:muhsintecn@gmail.com" className="text-indigo-600 hover:text-indigo-700 transition">muhsintecn@gmail.com</a></p>
          </div>
          <div className="mt-6 flex flex-col gap-3">
            <button onClick={onOpenPortal} className="px-6 py-3 bg-sky-600 hover:bg-sky-700 text-white font-semibold rounded-lg transition duration-200 flex items-center justify-center">
              <UserCircle className='w-5 h-5 mr-2' /> Client Portal Login
            </button>
            <a href="https://wa.me/256758822345?text=Hello%20MTES%20I%20need%20support" className="px-6 py-3 border border-green-600 text-green-600 font-semibold rounded-lg hover:bg-green-50 transition duration-200 flex items-center justify-center">
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.54 2 2.05 6.48 2.05 11.98c0 2.22.75 4.31 2.1 5.99L2.04 22l4.13-2.07c1.55.84 3.32 1.3 5.87 1.3 5.5 0 9.99-4.48 9.99-9.98S17.54 2 12.04 2zm5.79 14.8l-.28-.16c-1.28-.68-2.6-1.34-3.92-2.02l-.5-.26c-.46-.24-.87-.36-1.34.33-.49.72-1.03 1.4-1.57 2.04l-.2.24c-.2.23-.46.34-.73.34-.27 0-.53-.11-.73-.34l-1.37-1.6c-.6-.73-1.07-1.74-1.07-2.73 0-.16.02-.32.05-.48l.08-.4c.03-.16.08-.31.14-.46l.24-.46c.15-.28.32-.57.5-1.16.2-.64.44-1.28.69-1.93l.35-.91c.25-.66.44-1.27.6-1.72l.14-.38c.16-.43.25-.79.25-1.12 0-.25-.08-.47-.25-.66-.19-.21-.4-.36-.63-.48l-.34-.18c-.23-.12-.49-.18-.77-.18-.28 0-.54.06-.77.18l-.34.18c-.23.12-.44.27-.63.48-.17.19-.25.41-.25.66 0 .34.09.7.25 1.12l.14.38c.16.43.35 1.04.6 1.72l.35.91c.25.66.49 1.3.69 1.93.18.59.35.88.5 1.16l.24.46c.06.15.11.3.14.46l.08.4c.03.16.05.32.05.48 0 .99-.47 2-1.07 2.73l-1.37 1.6c-.2.23-.46.34-.73.34s-.53-.11-.73-.34l-.2-.24c-.54-.64-1.08-1.32-1.57-2.04-.47-.69-.88-.57-1.34-.33l-.5.26c-1.32.68-2.64 1.34-3.92 2.02l-.28.16c-.57.3-.96.65-1.16 1.03l-.04.08c-.2.43-.23.86-.05 1.25.18.4.52.66 1.05.69l.4.02c.43.02.83-.02 1.17-.18l.26-.14c.48-.25.99-.48 1.54-.67l.34-.12c.55-.19 1.13-.37 1.74-.53.61-.16 1.25-.33 1.9-.53l.38-.11c.65-.2 1.3-.4 1.96-.64l.43-.16c.55-.2 1.02-.55 1.37-.95l.07-.08c.35-.4.49-.83.43-1.27l-.05-.08c-.18-.38-.57-.73-1.16-1.03z"/></svg> 
                WhatsApp Support
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <form onSubmit={(e) => { e.preventDefault(); alert('Thank you — your message has been sent.'); setForm({ name: '', email: '', message: '' }) }} className="md:col-span-2 p-6 border border-slate-200 rounded-xl shadow-lg bg-white">
          <h3 className="text-xl font-bold text-slate-800 mb-4">Send Us a Direct Message</h3>
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your Full Name" className="w-full mb-4 p-3 text-base border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500" required />
          <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Work Email" type="email" className="w-full mb-4 p-3 text-base border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500" required />
          <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Your enquiry or project summary (e.g., 'Need a solar system quote for an industrial plant')" className="w-full mb-4 p-3 text-base border border-slate-300 rounded-lg h-32 focus:ring-indigo-500 focus:border-indigo-500" required />
          <button type="submit" className="w-full px-4 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition duration-200">
            Submit Enquiry
          </button>
        </form>
      </div>
    </section>
  )
}

function ClientPortal({ onClose }) {
  // Logic remains the same, but styling is updated for professional look
  const [loggedIn, setLoggedIn] = useState(false)
  const [creds, setCreds] = useState({ user: '', pass: '' })
  if (!loggedIn) return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[100]">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-8 transform transition-all duration-300 scale-100">
        <h3 className="text-2xl font-bold text-slate-800 mb-6">MTES Client Portal</h3>
        <input value={creds.user} onChange={(e) => setCreds({ ...creds, user: e.target.value })} placeholder="Email or Client ID" className="w-full mb-4 p-3 border border-slate-300 rounded-lg" />
        <input value={creds.pass} onChange={(e) => setCreds({ ...creds, pass: e.target.value })} placeholder="Password" type="password" className="w-full mb-6 p-3 border border-slate-300 rounded-lg" />
        <div className="flex gap-3">
          <button onClick={() => setLoggedIn(true)} className="flex-1 px-4 py-3 bg-sky-600 hover:bg-sky-700 text-white font-semibold rounded-lg">Secure Login</button>
          <button onClick={onClose} className="px-4 py-3 border border-slate-300 text-slate-700 font-medium rounded-lg hover:bg-slate-100">Close</button>
        </div>
      </div>
    </div>
  )
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[100]">
      <div className="bg-white rounded-xl shadow-2xl w-11/12 md:w-3/4 max-h-[90vh] p-8 overflow-auto transform transition-all duration-300 scale-100">
        <div className="flex items-center justify-between border-b pb-4 mb-4">
          <h3 className="text-2xl font-bold text-slate-800">Welcome to Your Client Dashboard</h3>
          <div className="flex gap-3">
            <button onClick={() => { setLoggedIn(false); setCreds({ user: '', pass: '' }) }} className="px-4 py-2 text-sm border border-slate-300 rounded-lg hover:bg-slate-100">Logout</button>
            <button onClick={onClose} className="px-4 py-2 text-sm bg-slate-200 rounded-lg hover:bg-slate-300">Close</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 border border-indigo-200 rounded-xl bg-indigo-50">
            <h4 className="font-bold text-xl text-indigo-800">My Projects</h4>
            <p className="text-sm text-slate-600 mt-2">Track real-time progress, view technical reports, and manage deliverables.</p>
            <ul className="mt-4 list-disc list-inside text-base text-slate-700 space-y-2">
              <li className='font-semibold'>Signature Hotel Kitchen – <span className='text-green-600'>Completed</span></li>
              <li>ShanLink Fiber – <span className='text-sky-600'>Phase 2 (On Schedule)</span></li>
              <li>MTES-Core Drone – <span className='text-yellow-600'>Prototype Testing (75% Complete)</span></li>
            </ul>
          </div>
          <div className="p-6 border border-sky-200 rounded-xl bg-sky-50">
            <h4 className="font-bold text-xl text-sky-800">Invoicing & Payments</h4>
            <p className="text-sm text-slate-600 mt-2">Access all invoices and securely process payments online.</p>
            <div className="mt-4 space-y-2">
              <a href="#" className="text-indigo-600 font-medium flex items-center">
                Download Invoice #MTES-1430 (Due) <ArrowRight className='w-4 h-4 ml-1'/>
              </a>
              <a href="#" className="text-green-600 font-medium flex items-center">
                View Receipt #MTES-1429 (Paid)
              </a>
            </div>
          </div>
          <div className="p-6 border border-orange-200 rounded-xl bg-orange-50">
            <h4 className="font-bold text-xl text-orange-800">Support & Ticketing</h4>
            <p className="text-sm text-slate-600 mt-2">Submit a new support ticket or check the status of existing requests.</p>
            <div className='mt-4'>
                <button className='px-4 py-2 bg-orange-600 text-white font-semibold rounded-lg text-sm'>Create New Ticket</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

function Footer() {
  return (
    <footer className="bg-slate-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-10 grid grid-cols-2 md:grid-cols-5 gap-8">
        {/* Brand Info */}
        <div className="col-span-2 md:col-span-2">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-600 to-sky-500 flex items-center justify-center text-white font-black text-lg">MT</div>
            <div className="text-xl font-extrabold text-white">MTES Global</div>
          </div>
          <p className="text-sm text-slate-400 mt-4 max-w-xs">Muhsin Technical Engineering Services (MTES) is your partner in advanced electrical, solar, and telecom solutions across Africa.</p>
        </div>

        {/* Quick Links */}
        <div>
          <div className="font-semibold text-white mb-3">Company</div>
          <div className="text-sm text-slate-400 space-y-2">
            <a href="#services" className="block hover:text-sky-400 transition">Expertise</a>
            <a href="#projects" className="block hover:text-sky-400 transition">Portfolio</a>
            <a href="#innovation" className="block hover:text-sky-400 transition">Innovation</a>
            <a href="#testimonials" className="block hover:text-sky-400 transition">Clients</a>
          </div>
        </div>

        {/* Support */}
        <div>
          <div className="font-semibold text-white mb-3">Support</div>
          <div className="text-sm text-slate-400 space-y-2">
            <a href="#contact" className="block hover:text-sky-400 transition">Contact Us</a>
            <a href="#" className="block hover:text-sky-400 transition">Terms of Service</a>
            <a href="#" className="block hover:text-sky-400 transition">Privacy Policy</a>
            <a href="#" className="block hover:text-sky-400 transition">Careers</a>
          </div>
        </div>

        {/* Contact Info */}
        <div>
          <div className="font-semibold text-white mb-3">Get in Touch</div>
          <div className="text-sm text-slate-400 space-y-2">
            <div className="block">+256 758 822 345</div>
            <div className="block">muhsintecn@gmail.com</div>
            <div className="block">Kampala, Uganda</div>
          </div>
        </div>
      </div>
      
      <div className="border-t border-slate-800 text-sm text-center py-5">
        <div className='max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between text-slate-400'>
            <span>© {new Date().getFullYear()} MTES Global. All rights reserved.</span>
            <span>Engineering the Future — Power, Innovation, Worldwide</span>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const [portalOpen, setPortalOpen] = useState(false)
  return (
    <div className="font-sans text-slate-900 leading-relaxed antialiased bg-white">
      <Navbar onOpenPortal={() => setPortalOpen(true)} />
      <main>
        <Hero />
        <Services />
        <Projects />
        <Testimonials /> {/* NEW SECTION */}
        <InnovationHub />
        <Partnerships />
        <Contact onOpenPortal={() => setPortalOpen(true)} />
      </main>
      <Footer />
      {portalOpen && <ClientPortal onClose={() => setPortalOpen(false)} />}
    </div>
  )
}