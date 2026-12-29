import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'

const paths = {
  home:'M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z',
  compass:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4 6-2 6-6 2 2-6 6-2Z',
  calendar:'M8 2v4m8-4v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z',
  user:'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m12-14a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  search:'m21 21-4.4-4.4M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z',
  bell:'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0',
  arrow:'M4 12h15m-6-6 6 6-6 6', back:'M20 12H5m6-6-6 6 6 6', right:'m9 18 6-6-6-6', left:'m15 18-6-6 6-6', down:'m6 9 6 6 6-6',
  pulse:'M3 12h4l3-7 4 14 3-7h4', cross:'M12 5v14M5 12h14',
  heart:'M20.8 5.8a5.3 5.3 0 0 0-7.5 0L12 7.1l-1.3-1.3a5.3 5.3 0 0 0-7.5 7.5l1.3 1.3L12 22l7.5-7.4 1.3-1.3a5.3 5.3 0 0 0 0-7.5ZM3 12h4l2-3 3 6 2-3h7',
  steth:'M6 3H4v5a5 5 0 0 0 10 0V3h-2m-3 10v2.5a5 5 0 0 0 10 0v-1m3-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  skin:'m12 2 1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2ZM5 15v6m-3-3h6m13-5v6m-3-3h6',
  tooth:'M12 5c-3-3-9-2-9 3 0 3 2 5 3 8s1 5 3 5c1 0 1-2 1-4 0-3 4-3 4 0 0 2 0 4 1 4 2 0 2-2 3-5s3-5 3-8c0-5-6-6-9-3Z',
  bone:'M7 13l6-6a3.4 3.4 0 0 1 4.5-4.5 3.4 3.4 0 0 1 4 4 3.4 3.4 0 0 1-4.5 4.5l-6 6a3.4 3.4 0 0 1-4.5 4.5 3.4 3.4 0 0 1-4-4A3.4 3.4 0 0 1 7 13Z',
  kid:'M7 9a5 5 0 1 1 10 0v3a5 5 0 0 1-10 0V9Zm1-3c1 3 5 4 9 3M9 12h.01m6 0h.01m-5 3c1 1 3 1 4 0M3 22c1-3 4-4 6-4m6 0c2 0 5 1 6 4',
  clock:'M12 6v6l4 2m6-2a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z',
  pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  star:'m12 2 3 6 7 1-5 5 1.2 7-6.2-3.3L5.8 21 7 14 2 9l7-1z',
  shield:'m12 22 5-3c3-2 4-5 4-8V5l-9-3-9 3v6c0 3 1 6 4 8l5 3Zm-4-10 3 3 5-6',
  help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2m0 3h.01',
  check:'m4 12 5 5L20 6', video:'M15 10l6-4v12l-6-4M5 5h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z',
  close:'m6 6 12 12M6 18 18 6', logout:'M10 17l5-5-5-5m5 5H3m9-8h7a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-7',
  mail:'M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm-2 2 10 7L22 7',
} as const
type Glyph = keyof typeof paths
function Icon({ name, size = 20 }: { name: Glyph; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={name === 'star' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={paths[name]} /></svg>
}

const categories = [
  { name: 'General Care', icon: 'steth', tint: 'bg-[#e1f5ef] text-[#08766a]' },
  { name: 'Cardiology', icon: 'heart', tint: 'bg-[#fce8eb] text-[#a9345c]' },
  { name: 'Dermatology', icon: 'skin', tint: 'bg-[#f0e9fd] text-[#7150a4]' },
  { name: 'Dental Care', icon: 'tooth', tint: 'bg-[#e5f2ff] text-[#2365a4]' },
  { name: 'Orthopedics', icon: 'bone', tint: 'bg-[#fff0db] text-[#9b5926]' },
  { name: 'Pediatrics', icon: 'kid', tint: 'bg-[#e4f5ec] text-[#277752]' },
] as const
const doctors = [
  { id: 0, name: 'Dr. Emily Chen', specialty: 'Cardiologist', category: 'Cardiology', experience: 12, rating: '4.9', reviews: 128, fee: 85, initials: 'EC', clinic: 'MediBook Clinic · Downtown', search: 'heart cardiovascular' },
  { id: 1, name: 'Dr. Arjun Patel', specialty: 'General Physician', category: 'General Care', experience: 10, rating: '4.8', reviews: 96, fee: 65, initials: 'AP', clinic: 'MediBook Clinic · Downtown', search: 'primary care checkup family' },
  { id: 2, name: 'Dr. Maya Johnson', specialty: 'Dermatologist', category: 'Dermatology', experience: 8, rating: '4.9', reviews: 112, fee: 75, initials: 'MJ', clinic: 'MediBook Clinic · Westside', search: 'skin acne' },
  { id: 3, name: 'Dr. Mateo Rivera', specialty: 'Dentist', category: 'Dental Care', experience: 9, rating: '4.8', reviews: 84, fee: 70, initials: 'MR', clinic: 'MediBook Clinic · Downtown', search: 'teeth cleaning oral health' },
  { id: 4, name: 'Dr. Nora Bennett', specialty: 'Orthopedic Specialist', category: 'Orthopedics', experience: 14, rating: '4.9', reviews: 109, fee: 95, initials: 'NB', clinic: 'MediBook Clinic · Westside', search: 'bone joint sports injury' },
  { id: 5, name: 'Dr. Leila Hassan', specialty: 'Pediatrician', category: 'Pediatrics', experience: 11, rating: '4.9', reviews: 121, fee: 80, initials: 'LH', clinic: 'MediBook Clinic · Downtown', search: 'children kids wellness' },
]
type Doctor = typeof doctors[number]
type Status = 'Upcoming' | 'Completed' | 'Cancelled'
type Visit = { id: string; doctor: number; date: string; time: string; mode: 'In-person' | 'Online'; status: Status; patient: string }
type Screen = 'home' | 'explore' | 'appointments' | 'profile' | 'booking' | 'confirmed' | 'onboarding' | 'welcome' | 'login' | 'register' | 'forgot'
const links = [{ screen: 'home', label: 'Home', icon: 'home' }, { screen: 'explore', label: 'Explore', icon: 'compass' }, { screen: 'appointments', label: 'Appointments', icon: 'calendar' }, { screen: 'profile', label: 'Profile', icon: 'user' }] as const
const timeGroups = [{ name: 'Morning', slots: ['9:00 AM', '9:30 AM', '10:30 AM', '11:30 AM'] }, { name: 'Afternoon', slots: ['1:00 PM', '2:00 PM', '3:30 PM', '4:30 PM'] }, { name: 'Evening', slots: ['5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM'] }]
const dateKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`
const asDate = (s: string) => new Date(`${s}T12:00:00`)
const offsetDay = (n: number) => { const d = new Date(); d.setDate(d.getDate()+n); return dateKey(d) }
const dateLabel = (s: string) => asDate(s).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })
const location = (v: Visit) => v.mode === 'Online' ? 'Online consultation' : doctors[v.doctor].clinic
const seed = (): Visit[] => [
  { id: 'MB-1042', doctor: 0, date: offsetDay(3), time: '10:30 AM', mode: 'In-person', status: 'Upcoming', patient: 'Alex Morgan' },
  { id: 'MB-1031', doctor: 1, date: offsetDay(-15), time: '2:00 PM', mode: 'Online', status: 'Completed', patient: 'Alex Morgan' },
  { id: 'MB-1028', doctor: 2, date: offsetDay(-25), time: '9:00 AM', mode: 'In-person', status: 'Cancelled', patient: 'Alex Morgan' },
]

const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#065e56] disabled:cursor-not-allowed disabled:bg-[#dce7e7] disabled:text-muted'
const secondary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-line bg-white px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-[#edf7f5]'
const textButton = 'inline-flex min-h-11 items-center gap-1.5 rounded-lg text-sm font-semibold text-brand hover:text-[#064d45]'
const card = 'rounded-[20px] border border-line bg-white shadow-[0_2px_5px_#203f4206]'
const field = 'min-h-12 w-full rounded-xl border border-line bg-white px-3.5 text-sm text-ink placeholder:text-muted'

function Brand() {
  return <span className="inline-flex items-center gap-2.5"><span className="grid size-10 place-items-center rounded-[12px] bg-brand text-white"><Icon name="pulse" size={24} /></span><span className="text-[23px] font-extrabold tracking-[-.055em]">Medi<span className="text-brand">Book</span></span></span>
}

function Portrait({ doctor, className = 'size-14' }: { doctor: Doctor; className?: string }) {
  const [failed, setFailed] = useState(false)
  return <span className={`relative grid shrink-0 place-items-center overflow-hidden rounded-xl bg-[#def2eb] font-bold text-brand ${className}`}>
    {doctor.initials}{!failed && <img src={`/doctor-${doctor.id}.webp`} alt={doctor.name} onError={() => setFailed(true)} className="absolute inset-0 size-full object-cover object-[center_12%]" />}
  </span>
}

function PatientPhoto({ initials, className }: { initials: string; className: string }) {
  const [failed, setFailed] = useState(false)
  return <span className={`relative grid shrink-0 place-items-center overflow-hidden rounded-full bg-[#dff2ed] font-bold text-brand ${className}`}>{initials}{!failed && <img src="/patient.webp" alt="" onError={()=>setFailed(true)} className="absolute inset-0 size-full object-cover"/>}</span>
}

function Heading({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return <div className="mb-3 flex flex-wrap items-center justify-between gap-x-3"><div><h2 className="text-[21px] font-bold tracking-[-.035em]">{title}</h2>{subtitle && <p className="mt-0.5 text-sm text-muted">{subtitle}</p>}</div>{action}</div>
}

function DoctorCard({ doctor, book, profile, listing = false }: { doctor: Doctor; book: () => void; profile: () => void; listing?: boolean }) {
  return <article className={`${card} flex min-w-0 flex-col overflow-hidden`}>
    <div className="relative m-2.5 mb-0"><Portrait key={doctor.id} doctor={doctor} className="h-[155px] w-full sm:h-[148px]" /><span className="absolute left-2.5 top-2.5 flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[12px] font-semibold text-[#116052] shadow-sm"><span className="size-1.5 rounded-full bg-[#178d70]" /> Available</span></div>
    <div className="flex flex-1 flex-col p-3.5 pt-3">
      <h3 className="truncate text-base font-bold" title={doctor.name}>{doctor.name}</h3>
      <p className="mt-0.5 text-sm font-medium text-brand">{doctor.specialty}</p>
      <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted"><span className="inline-flex items-center gap-1"><span className="text-[#a7650d]"><Icon name="star" size={15} /></span><strong className="text-ink">{doctor.rating}</strong><span>({doctor.reviews})</span></span><span aria-hidden="true">·</span><span>{doctor.experience} yrs exp.</span></div>
      {listing && <p className="mt-2 text-sm font-semibold">${doctor.fee} <span className="font-normal text-muted">/ consultation</span></p>}
      <div className="mt-auto flex flex-wrap gap-2 pt-3">{listing && <button className={`${secondary} flex-1 whitespace-nowrap`} onClick={profile}>View Profile</button>}<button className={`${listing ? primary : 'inline-flex min-h-11 items-center justify-center rounded-xl bg-[#e8f5f2] px-2 text-sm font-semibold text-brand hover:bg-[#d8eee9]'} flex-1 whitespace-nowrap`} onClick={book}>{listing ? 'Select Doctor' : 'Book Appointment'}</button></div>
    </div>
  </article>
}

function Dialog({ title, close, children }: { title: string; close: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { const element = ref.current; element?.showModal(); return () => { element?.close() } }, [])
  return <dialog ref={ref} aria-label={title} onCancel={e => { e.preventDefault(); close() }} onClick={e => { if (e.target === e.currentTarget) close() }} className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-auto rounded-[24px] border border-line bg-white p-0 text-ink shadow-xl backdrop:bg-[#102f38]/45"><div className="p-5 sm:p-6"><div className="mb-4 flex items-center justify-between gap-3"><h2 className="text-xl font-bold">{title}</h2><button onClick={close} aria-label="Close dialog" className={`${secondary} size-11 shrink-0 p-0`}><Icon name="close" /></button></div>{children}</div></dialog>
}

const slides = [
  { title: 'Your Health, Our Priority', text: 'Find trusted healthcare professionals near you.', icon: 'steth' },
  { title: 'Book Appointments Easily', text: 'Choose your preferred doctor and available time.', icon: 'calendar' },
  { title: 'Healthcare Made Simple', text: 'Manage appointments and receive booking updates.', icon: 'shield' },
] as const

function Illustration({ icon }: { icon: Glyph }) {
  return <div className="relative mx-auto grid aspect-square w-full max-w-[255px] place-items-center overflow-hidden rounded-full bg-[#e1f4ee] text-brand">
    <svg aria-hidden="true" viewBox="0 0 250 250" className="absolute inset-0 size-full" fill="none"><circle cx="125" cy="125" r="96" stroke="#a8dacf" strokeDasharray="4 7"/><circle cx="125" cy="125" r="75" fill="#c9eadf"/><path d="M34 79v18m-9-9h18m176 69v18m-9-9h18m-56-133v12m-6-6h12" stroke="#65b6a6" strokeWidth="2.5" strokeLinecap="round"/><circle cx="69" cy="193" r="5" fill="#65b6a6"/><circle cx="203" cy="70" r="5" fill="#65b6a6"/></svg>
    <span className="relative grid size-28 -rotate-6 place-items-center rounded-[32px] border-4 border-white bg-white text-brand shadow-[0_12px_28px_#20978435]"><Icon name={icon} size={62} /></span>
    <span className="absolute bottom-[22%] right-[20%] grid size-11 place-items-center rounded-full border-[3px] border-white bg-brand text-white"><Icon name="check" /></span>
  </div>
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [slide, setSlide] = useState(0)
  const [mobileLogin, setMobileLogin] = useState(false)
  const [authMessage, setAuthMessage] = useState('')
  const [patient, setPatient] = useState({ name: 'Alex Morgan', email: 'alex.morgan@example.com', phone: '(415) 555-0138' })
  const [visits, setVisits] = useState<Visit[]>(seed)
  const [tab, setTab] = useState<Status>('Upcoming')
  const [doctor, setDoctor] = useState(doctors[0])
  const [month, setMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1))
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [mode, setMode] = useState<Visit['mode']>('In-person')
  const [editId, setEditId] = useState('')
  const [confirmed, setConfirmed] = useState<Visit | null>(null)
  const [modal, setModal] = useState<{ kind: 'doctor'; doctor: Doctor } | { kind: 'details' | 'cancel'; visit: Visit } | { kind: 'notifications' | 'personal' | 'history' | 'help' } | null>(null)
  const [reminders, setReminders] = useState(true)
  const [toast, setToast] = useState('')
  const [heroFailed, setHeroFailed] = useState(false)
  const mainRef = useRef<HTMLElement>(null)
  const didMount = useRef(false)

  function go(target: Screen) {
    setModal(null)
    setAuthMessage('')
    setScreen(target)
  }
  useEffect(() => {
    if (!didMount.current) { didMount.current = true; return }
    window.scrollTo(0, 0)
    mainRef.current?.focus({ preventScroll: true })
  }, [screen])
  useEffect(() => { if (!toast) return; const id = window.setTimeout(() => setToast(''), 3800); return () => window.clearTimeout(id) }, [toast])

  function explore(filter = '', search = '') { setCategory(filter); setQuery(search); go('explore') }
  function navigate(next: Screen) { if (next === 'explore') explore(); else { if (next === 'appointments') setTab('Upcoming'); go(next) } }
  function startBooking(d: Doctor, v?: Visit) {
    setDoctor(d); setEditId(v?.id ?? ''); setDate(v?.date ?? ''); setTime(v?.time ?? ''); setMode(v?.mode ?? 'In-person')
    const base = v ? asDate(v.date) : new Date()
    setMonth(new Date(base.getFullYear(), base.getMonth(), 1)); go('booking')
  }
  function book() {
    if (!date || !time) return
    const v: Visit = { id: editId || `MB-${Date.now().toString().slice(-7)}`, doctor: doctor.id, date, time, mode, status: 'Upcoming', patient: patient.name }
    setVisits(previous => editId ? previous.map(item => item.id === editId ? v : item) : [...previous, v]); setConfirmed(v); go('confirmed')
  }
  function addCalendar(v: Visit) {
    const [h, m, period] = v.time.split(/[: ]/)
    const hour = Number(h) % 12 + (period === 'PM' ? 12 : 0)
    const start = `${v.date.replaceAll('-', '')}T${String(hour).padStart(2,'0')}${m}00`
    const end = `${v.date.replaceAll('-', '')}T${String(hour + (m === '30' ? 1 : 0)).padStart(2,'0')}${m === '30' ? '00' : '30'}00`
    const data = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//MediBook//EN','BEGIN:VEVENT',`UID:${v.id}@medibook.demo`,`DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d{3}/g,'')}`,`DTSTART:${start}`,`DTEND:${end}`,`SUMMARY:Appointment with ${doctors[v.doctor].name}`,`LOCATION:${location(v)}`,'END:VEVENT','END:VCALENDAR'].join('\r\n')
    const url = URL.createObjectURL(new Blob([data], { type: 'text/calendar' }))
    const link = document.createElement('a'); link.href = url; link.download = `${v.id}.ics`; link.click(); window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    setToast('Calendar file downloaded.')
  }
  function signIn(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const values = new FormData(e.currentTarget)
    if (screen === 'forgot') { setAuthMessage('Reset request previewed. No email was sent in this demo.'); return }
    setPatient(previous => ({ name: String(values.get('name') || previous.name), email: String(values.get('email') || previous.email), phone: String(values.get('phone') || previous.phone) }))
    go('home')
  }

  const nextVisit = visits.filter(v => v.status === 'Upcoming').sort((a,b) => a.date.localeCompare(b.date))[0]
  const results = doctors.filter(d => (!category || d.category === category) && `${d.name} ${d.specialty} ${d.category} ${d.search}`.toLowerCase().includes(query.trim().toLowerCase()))
  const navScreen = screen === 'booking' ? 'explore' : screen === 'confirmed' ? 'appointments' : screen
  const isAuth = ['onboarding','welcome','login','register','forgot'].includes(screen)
  const dateToday = dateKey(new Date())
  const monthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1)
  const days = new Date(month.getFullYear(), month.getMonth()+1, 0).getDate()
  const first = month.getDay()
  const initials = patient.name.trim().split(/\s+/).slice(0,2).map(n=>n[0]).join('').toUpperCase()
  const searchForm = (desktop: boolean) => <form role="search" className={`relative ${desktop ? 'hidden w-[320px] md:block' : 'w-full md:hidden'}`} onSubmit={e => { e.preventDefault(); explore('', query) }}><span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"><Icon name="search" size={18} /></span><input aria-label="Search doctors or services" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search doctors or services" className={`${field} min-h-11 bg-[#f6f9fa] pl-10`} /></form>

  function visitSummary(v: Visit) {
    return <dl className="grid gap-3 text-sm sm:grid-cols-2">{[
      ['Patient',v.patient],['Doctor',doctors[v.doctor].name],['Date',dateLabel(v.date)],['Time',v.time],['Consultation type',v.mode],['Clinic location',location(v)],['Booking ID',v.id],
    ].map(([label,value])=><div key={label}><dt className="text-muted">{label}</dt><dd className="mt-0.5 font-semibold">{value}</dd></div>)}</dl>
  }

  const mobileNav = <nav aria-label="Mobile navigation" className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-4 border-t border-line bg-white px-1 pt-1 pb-[max(4px,env(safe-area-inset-bottom))] md:hidden">{links.map(link => <button key={link.screen} aria-current={navScreen===link.screen ? 'page' : undefined} onClick={()=>navigate(link.screen)} className={`flex min-h-[58px] min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-0.5 text-sm font-semibold tracking-[-.045em] ${navScreen===link.screen?'text-brand':'text-muted'}`}><Icon name={link.icon} size={20}/>{link.label}</button>)}</nav>

  if (isAuth) return <main ref={mainRef} tabIndex={-1} className="flex min-h-dvh items-center justify-center p-4 sm:p-8">
    <div key={screen} className={`${card} w-full max-w-[420px] animate-arrive p-6 sm:p-8`}>
      <div className="mb-5 flex items-center justify-between gap-2"><Brand />{screen==='onboarding' ? <button className={textButton} onClick={()=>go('welcome')}>Skip</button> : <button className={textButton} onClick={()=>go(screen==='welcome'?'onboarding':screen==='forgot'?'login':'welcome')}><Icon name="back" size={17}/> Back</button>}</div>
      {screen==='onboarding' ? <div key={slide} className="animate-arrive text-center"><Illustration icon={slides[slide].icon}/><h1 className="mt-6 text-3xl font-extrabold tracking-tight">{slides[slide].title}</h1><p className="mt-2 text-muted">{slides[slide].text}</p><div className="my-3 flex justify-center" aria-label="Onboarding pages">{slides.map((s,i)=><button key={s.title} aria-label={`Page ${i+1}: ${s.title}`} aria-current={slide===i?'step':undefined} onClick={()=>setSlide(i)} className="grid size-11 place-items-center rounded-full"><span className={`h-2 rounded-full ${slide===i?'w-6 bg-brand':'w-2 bg-[#9ab7ba]'}`}/></button>)}</div><button className={`${primary} w-full`} onClick={()=>slide===2?go('welcome'):setSlide(slide+1)}>{slide===2?'Get Started':'Next'}<Icon name="arrow" size={17}/></button></div>
      : screen==='welcome' ? <div className="text-center"><Illustration icon="pulse"/><h1 className="mt-5 text-3xl font-extrabold tracking-tight">Welcome to MediBook</h1><p className="mt-2 text-muted">Smart healthcare booking, all in one place.</p><div className="mt-6 grid gap-2"><button className={primary} onClick={()=>{setMobileLogin(false);go('login')}}>Log In</button><button className={secondary} onClick={()=>go('register')}>Create Account</button><button className={`${textButton} justify-center`} onClick={()=>go('home')}>Continue with sample profile</button></div></div>
      : <><h1 className="text-3xl font-extrabold tracking-tight">{screen==='register'?'Create account':screen==='forgot'?'Forgot password?':'Welcome back'}</h1><p className="mt-2 text-sm text-muted">{screen==='forgot'?'Enter your email to preview the reset flow.':'Use sample details to explore this prototype. No account is created.'}</p>
        <form onSubmit={signIn} className="mt-5 grid gap-3">
          {screen==='register' && <label className="grid gap-1.5 text-sm font-semibold">Full name<input className={field} name="name" required autoComplete="name" placeholder="Alex Morgan"/></label>}
          {screen==='login' && mobileLogin ? <label className="grid gap-1.5 text-sm font-semibold">Mobile number<input className={field} type="tel" name="phone" required autoComplete="tel" placeholder="+1 (555) 000-0000"/></label> : <label className="grid gap-1.5 text-sm font-semibold">Email address<input className={field} type="email" name="email" required autoComplete="email" placeholder="you@example.com"/></label>}
          {screen!=='forgot' && !(screen==='login' && mobileLogin) && <label className="grid gap-1.5 text-sm font-semibold">Password<input className={field} type="password" name="password" required minLength={6} autoComplete={screen==='register'?'new-password':'current-password'} placeholder="At least 6 characters"/></label>}
          {screen==='login' && !mobileLogin && <button type="button" className={`${textButton} justify-self-end`} onClick={()=>go('forgot')}>Forgot password?</button>}
          <button className={primary}>{screen==='register'?'Create Account':screen==='forgot'?'Preview Reset Request':'Log In'}</button>
          {authMessage && <p role="status" className="rounded-xl bg-[#e5f5f0] p-3 text-sm text-brand">{authMessage}</p>}
        </form>
        {screen==='login' && <div className="mt-3 grid gap-2"><button className={secondary} onClick={()=>setMobileLogin(!mobileLogin)}>Use {mobileLogin?'email and password':'mobile number'} instead</button><button className={secondary} onClick={()=>{go('home');setToast('Google sign-in previewed with the sample profile.')}}><span className="font-extrabold text-[#2857a4]">G</span> Continue with Google</button><button className={`${textButton} justify-center`} onClick={()=>go('register')}>Create an account</button></div>}
      </>}
    </div>
  </main>

  return <div className="min-h-dvh md:pl-[220px] xl:pl-[232px]">
    <aside className="fixed inset-y-0 left-0 z-20 hidden w-[220px] flex-col border-r border-line bg-white p-4 md:flex xl:w-[232px] xl:p-5">
      <button aria-label="MediBook home" className="mb-11 ml-2 self-start rounded-xl" onClick={()=>navigate('home')}><Brand /></button>
      <p className="mb-2 px-3 text-[12px] font-bold tracking-[.13em] text-muted">WORKSPACE</p>
      <nav aria-label="Main navigation" className="grid gap-1.5">{links.map(link=><button key={link.screen} onClick={()=>navigate(link.screen)} aria-current={navScreen===link.screen?'page':undefined} className={`flex min-h-12 items-center gap-3 rounded-xl px-3 text-sm font-semibold transition-colors ${navScreen===link.screen?'bg-[#e4f4ef] text-brand':'text-muted hover:bg-wash'}`}><Icon name={link.icon}/>{link.label}</button>)}</nav>
      <div className="mt-auto border-t border-line pt-3"><button className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-semibold text-muted hover:bg-wash" onClick={()=>setModal({kind:'help'})}><Icon name="help"/> Help &amp; support</button><button className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-semibold text-muted hover:bg-wash" onClick={()=>{setSlide(0);go('onboarding')}}><Icon name="compass"/> App walkthrough</button><p className="mt-4 px-3 text-[12px] font-medium text-muted">Smart Healthcare Booking</p></div>
    </aside>

    <header className="border-b border-line bg-white"><div className="mx-auto flex min-h-[68px] max-w-[1500px] items-center justify-between gap-3 px-4 md:min-h-[72px] md:px-7 xl:px-9">
      <button aria-label="MediBook home" onClick={()=>navigate('home')} className="rounded-xl md:hidden"><Brand /></button>
      <p className="hidden text-sm font-semibold text-muted md:flex md:items-center md:gap-2"><span className="grid size-8 place-items-center rounded-lg bg-[#e8f5f2] text-brand"><Icon name={links.find(l=>l.screen===navScreen)?.icon ?? 'home'} size={17}/></span>{links.find(l=>l.screen===navScreen)?.label ?? 'Home'}</p>
      <div className="flex min-w-0 items-center gap-2.5 sm:gap-4">{searchForm(true)}<button aria-label="Notifications" onClick={()=>setModal({kind:'notifications'})} className="relative grid size-11 shrink-0 place-items-center rounded-xl border border-line text-muted hover:bg-wash"><Icon name="bell"/>{reminders&&nextVisit&&<span className="absolute right-2.5 top-2 size-2 rounded-full bg-[#1b947d] ring-2 ring-white"/>}</button><button aria-label="Open profile" onClick={()=>go('profile')} className="flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-xl"><PatientPhoto initials={initials} className="size-10 text-sm"/><span className="hidden max-w-[125px] truncate text-sm font-semibold xl:block">{patient.name}</span><span className="hidden text-muted xl:block"><Icon name="down" size={14}/></span></button></div>
    </div></header>

    <main ref={mainRef} tabIndex={-1} className="mx-auto max-w-[1500px] px-4 pb-24 pt-5 outline-none sm:px-6 md:px-7 md:pb-10 md:pt-7 xl:px-9">
      <div key={screen} className="animate-arrive">
      {screen==='home' && <>
        <div className="mb-5 flex items-end justify-between gap-3"><div><p className="mb-1.5 flex items-center gap-2 text-[12px] font-bold tracking-[.13em] text-brand"><span className="size-1.5 rounded-full bg-[#15977d]"/> YOUR HEALTH HUB</p><h1 className="text-[29px] font-extrabold leading-tight tracking-[-.055em] sm:text-[36px]">Hello, Welcome Back!</h1><p className="mt-1.5 text-sm text-muted sm:text-[15px]">Find the right care and manage your appointments in one place.</p></div><div className="hidden items-center gap-2 whitespace-nowrap rounded-xl border border-line bg-white px-3 py-2.5 text-sm font-medium text-muted lg:flex"><Icon name="calendar" size={17}/>{new Date().toLocaleDateString('en-US',{weekday:'short',month:'long',day:'numeric'})}</div></div>
        <div className="mb-4 md:hidden">{searchForm(false)}</div>
        <section className="relative isolate mb-6 overflow-hidden rounded-[22px] bg-[#075651] text-white sm:min-h-[244px]">
          {!heroFailed&&<img src="/hero.webp" alt="" onError={()=>setHeroFailed(true)} className="absolute inset-y-0 right-0 -z-20 h-full w-[78%] object-cover object-[center_28%] sm:w-[67%] sm:object-[center_28%]"/>}
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#075651_10%,#075651_26%,#075651e8_45%,#07565135_75%,#07565120)] sm:bg-[linear-gradient(90deg,#075651_0%,#075651_35%,#07565110_70%)]"/>
          <div className="relative py-5 pl-5 pr-3 sm:py-6 sm:pl-8"><span className="inline-flex items-center gap-1.5 rounded-full bg-[#d9f4ed] px-2.5 py-1 text-[12px] font-bold text-[#075651]"><Icon name="shield" size={13}/> CARE YOU CAN TRUST</span><h2 className="mt-2.5 max-w-[255px] text-[28px] font-bold leading-[1.08] tracking-[-.045em] sm:max-w-none sm:text-[39px]">Better care,<br/>starts here.</h2><p className="mt-2 max-w-[200px] text-sm font-medium text-[#e1f8f3] sm:max-w-none">Connect with trusted specialists on your schedule.</p><button className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-4 text-sm font-bold text-[#075651] hover:bg-[#d9f4ed]" onClick={()=>explore()}>Find a Doctor <Icon name="arrow" size={17}/></button></div>
        </section>
        <section className="mb-6"><Heading title="Medical Services" subtitle="Explore popular specialties" action={<button className={textButton} onClick={()=>explore()}>View all <Icon name="arrow" size={16}/></button>}/><div className="grid grid-cols-3 gap-2.5 lg:grid-cols-6 lg:gap-3">{categories.map(c=><button key={c.name} onClick={()=>explore(c.name)} className={`${card} flex min-h-[97px] flex-col items-center justify-center gap-2 px-1 py-2.5 text-center text-sm font-semibold transition-colors hover:border-[#8dc7bd] hover:bg-[#fbfffe]`}><span className={`grid size-[43px] place-items-center rounded-xl ${c.tint}`}><Icon name={c.icon} size={23}/></span>{c.name}</button>)}</div></section>
        <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(268px,.38fr)]">
          <section><Heading title="Recommended Doctors" subtitle="Top-rated specialists for your care" action={<button className={textButton} onClick={()=>explore()}>View all <Icon name="arrow" size={16}/></button>}/><div className="grid gap-3 sm:grid-cols-3">{doctors.slice(0,3).map(d=><DoctorCard key={d.id} doctor={d} book={()=>startBooking(d)} profile={()=>setModal({kind:'doctor',doctor:d})}/>)}</div></section>
          <section><Heading title="Upcoming Appointment" subtitle="Your next scheduled visit"/><div className={`${card} p-4`}>{nextVisit ? <>
            <div className="mb-3 flex items-center gap-3"><Portrait key={nextVisit.doctor} doctor={doctors[nextVisit.doctor]} className="size-11"/><div><h3 className="font-bold">{doctors[nextVisit.doctor].name}</h3><p className="text-sm text-muted">{doctors[nextVisit.doctor].specialty}</p></div></div>
            <div className="grid gap-2 rounded-xl bg-wash p-3 text-sm font-medium text-muted"><span className="flex items-center gap-2"><Icon name="calendar" size={16}/>{dateLabel(nextVisit.date)}</span><span className="flex items-center gap-2"><Icon name="clock" size={16}/>{nextVisit.time} · {nextVisit.mode}</span></div>
            <button className={`${secondary} mt-3 w-full text-brand`} onClick={()=>setModal({kind:'details',visit:nextVisit})}>View Details <Icon name="arrow" size={16}/></button>
          </> : <p className="text-sm text-muted">No upcoming appointments. Find a doctor to schedule your next visit.</p>}</div></section>
        </div>
      </>}

      {screen==='explore'&&<><h1 className="text-3xl font-extrabold tracking-tight">Find a specialist</h1><p className="mb-5 mt-2 text-muted">Browse trusted doctors and find the right care for you.</p><label className="mb-4 block max-w-lg"><span className="sr-only">Filter doctors or services</span><input className={field} value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search doctors or services"/></label><div className="mb-6 flex flex-wrap gap-2">{['',...categories.map(c=>c.name)].map(c=><button key={c} aria-pressed={c===category} className={c===category?primary:secondary} onClick={()=>setCategory(c)}>{c||'All specialties'}</button>)}</div><Heading title={category||'Available doctors'} subtitle={`${results.length} ${results.length===1?'doctor':'doctors'} found`}/>{results.length?<div className="grid max-w-5xl gap-4 sm:grid-cols-2 xl:grid-cols-3">{results.map(d=><DoctorCard listing key={d.id} doctor={d} book={()=>startBooking(d)} profile={()=>setModal({kind:'doctor',doctor:d})}/>)}</div>:<div className={`${card} max-w-lg p-6`}><p className="text-muted">No doctors match these filters in the demo directory.</p><button className={`${textButton} mt-2`} onClick={()=>explore()}>Clear filters</button></div>}</>}

      {screen==='booking'&&<><button className={textButton} onClick={()=>editId?navigate('appointments'):go('explore')}><Icon name="back" size={18}/> Back</button><h1 className="text-3xl font-extrabold tracking-tight">{editId?'Reschedule appointment':'Book an appointment'}</h1><p className="mb-5 mt-2 text-muted">Choose a date, time, and consultation type.</p><div className="grid max-w-5xl items-start gap-4 lg:grid-cols-2"><section className={`${card} p-4 sm:p-5`}><div className="mb-4 flex items-center gap-3"><Portrait key={doctor.id} doctor={doctor}/><div><h2 className="font-bold">{doctor.name}</h2><p className="text-sm text-muted">{doctor.specialty} · ${doctor.fee}</p></div></div><div className="border-t border-line pt-3"><div className="flex items-center justify-between gap-2"><button className={`${secondary} size-11 p-0 disabled:opacity-50`} aria-label="Previous month" disabled={month<=monthStart} onClick={()=>setMonth(new Date(month.getFullYear(),month.getMonth()-1,1))}><Icon name="left"/></button><h3 aria-live="polite" className="text-center font-bold">{month.toLocaleDateString('en-US',{month:'long',year:'numeric'})}</h3><button className={`${secondary} size-11 p-0`} aria-label="Next month" onClick={()=>setMonth(new Date(month.getFullYear(),month.getMonth()+1,1))}><Icon name="right"/></button></div>
        <div className="mt-3 grid grid-cols-7 gap-y-1 text-center">{['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d=><span key={d} className="py-2 text-sm font-semibold text-muted">{d}</span>)}{Array.from({length:first},(_,i)=><span key={`empty${i}`}/>)}{Array.from({length:days},(_,i)=>{const d=new Date(month.getFullYear(),month.getMonth(),i+1), key=dateKey(d), disabled=key<dateToday||d.getDay()===0||d.getDay()===6;return <button key={key} disabled={disabled} aria-label={`${dateLabel(key)}${disabled?', unavailable':''}`} aria-pressed={date===key} className={`mx-auto min-h-11 w-full max-w-11 rounded-lg text-sm font-semibold ${date===key?'bg-brand text-white':disabled?'text-muted line-through':'bg-[#e8f6f1] text-brand hover:bg-[#d3ece4]'}`} onClick={()=>{setDate(key);setTime('')}}>{i+1}</button>})}</div><p className="mt-3 flex flex-wrap gap-4 text-sm text-muted"><span className="inline-flex items-center gap-1.5"><span className="size-3 rounded bg-[#cdebe0]"/> Available</span><span className="inline-flex items-center gap-1.5"><span className="size-3 rounded border border-line bg-wash"/> Unavailable</span></p></div></section>
        <section className={`${card} p-4 sm:p-5`}><h2 className="text-xl font-bold">Select a time</h2><p className="mb-4 mt-1 text-sm text-muted">{date?dateLabel(date):'Choose an available date first.'}</p>{timeGroups.map((group,g)=><div key={group.name} className="mb-4"><h3 className="mb-1.5 text-sm font-semibold">{group.name}</h3><div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4">{group.slots.map((t,i)=>{const occupied=(i+g)%4===1||visits.some(v=>v.id!==editId&&v.status==='Upcoming'&&v.doctor===doctor.id&&v.date===date&&v.time===t);return <button key={t} disabled={!date||occupied} aria-pressed={time===t} aria-label={`${t}${occupied?', booked':''}`} className={`min-h-11 rounded-lg border px-1 text-sm font-semibold ${time===t?'border-brand bg-brand text-white':occupied?'border-line bg-wash text-muted line-through':'border-line text-brand enabled:hover:bg-[#e8f6f1] disabled:text-muted'}`} onClick={()=>setTime(t)}>{t}</button>})}</div></div>)}<p className="mb-4 text-sm text-muted">Crossed-out times are booked.</p><h3 className="mb-2 text-sm font-semibold">Consultation type</h3><div className="mb-4 grid grid-cols-2 gap-2">{(['In-person','Online'] as const).map(m=><button key={m} aria-pressed={mode===m} className={`${mode===m?primary:secondary} px-2`} onClick={()=>setMode(m)}><Icon name={m==='Online'?'video':'pin'} size={17}/>{m}</button>)}</div><button className={`${primary} w-full`} disabled={!date||!time} onClick={book}>{editId?'Confirm Reschedule':'Continue to Booking'} <Icon name="arrow" size={17}/></button></section></div></>}

      {screen==='confirmed'&&confirmed&&<section className={`${card} mx-auto max-w-xl p-5 sm:p-8`}><div className="text-center"><span className="mx-auto grid size-[76px] place-items-center rounded-full bg-[#def4eb] text-brand ring-8 ring-[#eff9f5]"><Icon name="check" size={39}/></span><h1 className="mt-5 text-3xl font-extrabold tracking-tight">Appointment Confirmed!</h1><p className="mt-2 text-sm text-muted">Your appointment is saved for this demo session.</p></div><div className="my-5 rounded-xl bg-wash p-4">{visitSummary(confirmed)}</div><div className="grid gap-2"><button className={primary} onClick={()=>navigate('appointments')}>View My Appointment</button><button className={secondary} onClick={()=>addCalendar(confirmed)}><Icon name="calendar" size={18}/> Add to Calendar</button><button className={`${textButton} justify-center`} onClick={()=>go('home')}>Back to Home</button></div></section>}

      {screen==='appointments'&&<><h1 className="text-3xl font-extrabold tracking-tight">My appointments</h1><p className="mb-5 mt-2 text-muted">View and manage your visits in one place.</p><div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Appointment status">{(['Upcoming','Completed','Cancelled'] as const).map(s=><button key={s} aria-pressed={tab===s} className={`${tab===s?primary:secondary} px-2.5 sm:px-4`} onClick={()=>setTab(s)}>{s}</button>)}</div><div className="grid max-w-3xl gap-3">{visits.filter(v=>v.status===tab).map(v=><article key={v.id} className={`${card} p-4`}><div className="flex flex-wrap items-center gap-3"><Portrait key={v.doctor} doctor={doctors[v.doctor]}/><div className="flex-1"><h2 className="font-bold">{doctors[v.doctor].name}</h2><p className="text-sm text-muted">{dateLabel(v.date)} · {v.time}</p><p className="mt-0.5 text-sm text-muted">{location(v)}</p></div><span className="rounded-full bg-[#e8f6f1] px-2.5 py-1 text-[12px] font-semibold text-brand">{v.status}</span></div><div className="mt-3 flex flex-wrap gap-2"><button className={secondary} onClick={()=>setModal({kind:'details',visit:v})}>View Details</button>{v.status==='Upcoming'&&<><button className={secondary} onClick={()=>startBooking(doctors[v.doctor],v)}>Reschedule</button><button className={`${textButton} px-2 text-[#a23746]`} onClick={()=>setModal({kind:'cancel',visit:v})}>Cancel appointment</button></>}</div></article>)}{!visits.some(v=>v.status===tab)&&<p className={`${card} p-5 text-muted`}>No {tab.toLowerCase()} appointments.</p>}</div></>}

      {screen==='profile'&&<><h1 className="text-3xl font-extrabold tracking-tight">My profile</h1><p className="mb-5 mt-2 text-muted">Manage your details and preferences.</p><section className={`${card} max-w-2xl p-4 sm:p-6`}><div className="flex items-center gap-4"><PatientPhoto initials={initials} className="size-16 text-xl"/><div className="min-w-0"><h2 className="text-xl font-bold">{patient.name}</h2><p className="break-all text-sm text-muted">{patient.email}</p><p className="text-sm text-muted">{patient.phone}</p></div></div><div className="mt-5 grid divide-y divide-line border-y border-line">{([{kind:'personal', label:'Personal information',icon:'user'},{kind:'history',label:'Medical history',icon:'pulse'},{kind:'notifications',label:'Notification settings',icon:'bell'},{kind:'help',label:'Help and support',icon:'help'}] as const).map(row=><button className="flex min-h-14 items-center gap-3 py-2 text-left text-sm font-semibold hover:text-brand" key={row.kind} onClick={()=>setModal({kind:row.kind})}><span className="text-brand"><Icon name={row.icon}/></span><span className="flex-1">{row.label}</span><Icon name="right" size={17}/></button>)}</div><div className="mt-4 flex flex-wrap gap-2"><button className={secondary} onClick={()=>go('welcome')}><Icon name="logout" size={17}/> Log Out</button><button className={textButton} onClick={()=>{setSlide(0);go('onboarding')}}>App walkthrough <Icon name="arrow" size={17}/></button></div></section></>}
      </div>
    </main>
    {mobileNav}
    {toast && <div role="status" className="fixed bottom-19 left-1/2 z-30 w-max max-w-[calc(100%-2rem)] -translate-x-1/2 rounded-xl bg-ink px-4 py-3 text-sm font-semibold text-white shadow-lg md:bottom-5">{toast}</div>}
    {modal&&<Dialog key={modal.kind} title={modal.kind==='doctor'?'Doctor profile':modal.kind==='details'?'Appointment details':modal.kind==='cancel'?'Cancel this appointment?':modal.kind==='personal'?'Personal information':modal.kind==='history'?'Medical history':modal.kind==='help'?'Help and support':'Notifications'} close={()=>setModal(null)}>
      {modal.kind==='doctor'&&<><div className="flex items-center gap-3"><Portrait key={modal.doctor.id} doctor={modal.doctor} className="size-[70px]"/><div><h3 className="text-lg font-bold">{modal.doctor.name}</h3><p className="text-sm text-brand">{modal.doctor.specialty}</p><p className="mt-1 text-sm text-muted">{modal.doctor.experience} years of experience · {modal.doctor.rating} ({modal.doctor.reviews} reviews)</p></div></div><p className="my-4 text-sm text-muted">{modal.doctor.clinic} · ${modal.doctor.fee} per consultation</p><button className={primary} onClick={()=>startBooking(modal.doctor)}>Select Doctor</button></>}
      {modal.kind==='details'&&<>{visitSummary(modal.visit)}{modal.visit.status==='Upcoming'&&<div className="mt-5 flex flex-wrap gap-2"><button className={primary} onClick={()=>startBooking(doctors[modal.visit.doctor],modal.visit)}>Reschedule</button><button className={secondary} onClick={()=>addCalendar(modal.visit)}>Add to Calendar</button></div>}</>}
      {modal.kind==='cancel'&&<><p className="text-sm text-muted">Your visit with {doctors[modal.visit.doctor].name} on {dateLabel(modal.visit.date)} at {modal.visit.time} will move to Cancelled.</p><div className="mt-4 flex flex-wrap gap-2"><button className={secondary} onClick={()=>setModal(null)}>Keep appointment</button><button className={`${primary} bg-[#a23746] hover:bg-[#812332]`} onClick={()=>{setVisits(items=>items.map(v=>v.id===modal.visit.id?{...v,status:'Cancelled'}:v));setTab('Cancelled');setModal(null);setToast('Appointment cancelled.')}}>Confirm cancellation</button></div></>}
      {modal.kind==='notifications'&&<><label className="flex min-h-11 items-center justify-between gap-3 text-sm font-semibold">Appointment reminders<input type="checkbox" checked={reminders} onChange={e=>setReminders(e.target.checked)} className="size-5 accent-brand"/></label><p className="mt-2 text-sm text-muted">{reminders&&nextVisit?`Your next visit is with ${doctors[nextVisit.doctor].name} on ${dateLabel(nextVisit.date)} at ${nextVisit.time}.`:'No appointment reminders to show.'} Notifications are preview-only.</p></>}
      {modal.kind==='personal'&&<form className="grid gap-3" onSubmit={e=>{e.preventDefault();const data=new FormData(e.currentTarget);setPatient({name:String(data.get('name')),email:String(data.get('email')),phone:String(data.get('phone'))});setModal(null);setToast('Profile updated for this session.')}}>{(['name','email','phone'] as const).map(k=><label className="grid gap-1.5 text-sm font-semibold capitalize" key={k}>{k}<input required className={field} name={k} defaultValue={patient[k]} type={k==='email'?'email':k==='phone'?'tel':'text'}/></label>)}<button className={primary}>Save changes</button></form>}
      {modal.kind==='history'&&<><p className="text-sm text-muted">This demo does not store medical records. You can review your completed sample appointments here.</p><button className={`${primary} mt-4`} onClick={()=>{setTab('Completed');go('appointments')}}>View completed visits</button></>}
      {modal.kind==='help'&&<div className="grid gap-3 text-sm"><details className="rounded-xl border border-line px-3"><summary className="flex min-h-11 cursor-pointer items-center font-semibold">How do I change my appointment?</summary><p className="pb-3 text-muted">Open Appointments, then choose Reschedule or Cancel appointment under your upcoming visit.</p></details><details className="rounded-xl border border-line px-3"><summary className="flex min-h-11 cursor-pointer items-center font-semibold">Does MediBook contact a real clinic?</summary><p className="pb-3 text-muted">No. This is a portfolio prototype with sample doctors, appointments, and sign-in screens.</p></details></div>}
    </Dialog>}
  </div>
}
