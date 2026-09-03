import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  Bell,
  BookOpen,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  CircleHelp,
  Clock3,
  CreditCard,
  Download,
  FileCheck2,
  FileText,
  Headphones,
  LayoutDashboard,
  LockKeyhole,
  LogOut,
  Menu,
  MessageCircle,
  Play,
  Plus,
  Radio,
  Search,
  Save,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  ShoppingBag,
  Send,
  Trash2,
  UserRound,
  UsersRound,
  Video,
  X,
  Zap,
} from 'lucide-react'

type Role = 'admin' | 'staff' | 'applicant' | 'employee'
type Section = 'overview' | 'courses' | 'schedule' | 'people' | 'billing' | 'content'
type PublicView = 'home' | 'standalone' | 'course'

type SupportMessage = {
  id: number
  author: string
  body: string
  fromAdmin?: boolean
}

type AppSettings = {
  sessionAlerts: boolean
  emailReminders: boolean
  compactDensity: boolean
}

type Course = {
  id: string
  title: string
  kicker: string
  description: string
  duration: string
  lessons: number
  price: number
  progress: number
  status: 'In progress' | 'Ready to start' | 'Completed'
  image: string
  imageCredit: string
  tag: string
  accent: string
  enrolled: boolean
  certificateName: string
  certificateCode: string
  certificateSummary: string
}

type Session = {
  id: string
  title: string
  date: string
  day: string
  time: string
  provider: 'Zoom' | 'YouTube Live'
  state: 'Live today' | 'Upcoming' | 'Completed'
  spots: string
  mode: string
  link: string
}

const imageSet = {
  hero: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1600&q=88',
  classroom: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1100&q=84',
  technology: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1100&q=84',
  instructor: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=84',
  team: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1100&q=84',
}

const initialCourses: Course[] = [
  {
    id: 'core',
    title: 'Security Officer Core',
    kicker: 'FOUNDATION / 01',
    description: 'Observation, reporting, professional conduct, emergency response, and the standards that hold the shift together.',
    duration: '18 hours',
    lessons: 8,
    price: 125,
    progress: 68,
    status: 'In progress',
    image: imageSet.classroom,
    imageCredit: 'Unsplash / Campaign Creators',
    tag: 'Core track',
    accent: 'amber',
    enrolled: true,
    certificateName: 'Security Officer Core — Completion Certificate',
    certificateCode: 'SEC-CORE-101',
    certificateSummary: 'Foundational private-security readiness, reporting, conduct, and response practices.',
  },
  {
    id: 'armed',
    title: 'Armed Security Fundamentals',
    kicker: 'ARMED TRACK / 02',
    description: 'A structured learning path for armed security personnel, built around safe judgment, policy, equipment, and accountability.',
    duration: '32 hours',
    lessons: 12,
    price: 325,
    progress: 12,
    status: 'Ready to start',
    image: imageSet.instructor,
    imageCredit: 'Unsplash / LinkedIn Sales Solutions',
    tag: 'Advanced',
    accent: 'blue',
    enrolled: true,
    certificateName: 'Armed Security Fundamentals — Completion Certificate',
    certificateCode: 'SEC-ARM-201',
    certificateSummary: 'Academy coursework covering judgment, policy, equipment awareness, and accountable armed-security practice.',
  },
  {
    id: 'systems',
    title: 'Electronic Security Systems',
    kicker: 'TECHNOLOGY / 03',
    description: 'Cameras, access control, alarm response, and the operating habits that make a security system useful.',
    duration: '14 hours',
    lessons: 7,
    price: 175,
    progress: 0,
    status: 'Ready to start',
    image: imageSet.technology,
    imageCredit: 'Unsplash / John Schnobrich',
    tag: 'Technical',
    accent: 'mint',
    enrolled: true,
    certificateName: 'Electronic Security Systems — Completion Certificate',
    certificateCode: 'SEC-SYS-301',
    certificateSummary: 'Applied coursework in cameras, access control, alarm response, and security-system operations.',
  },
  {
    id: 'baton',
    title: 'Baton & Impact Tool Awareness',
    kicker: 'EQUIPMENT / 04',
    description: 'Foundational awareness of storage, inspection, policy, decision-making, and documentation for approved impact tools.',
    duration: '6 hours',
    lessons: 5,
    price: 95,
    progress: 0,
    status: 'Ready to start',
    image: imageSet.classroom,
    imageCredit: 'Unsplash / Campaign Creators',
    tag: 'Equipment',
    accent: 'amber',
    enrolled: false,
    certificateName: 'Baton & Impact Tool Awareness — Course Completion Certificate',
    certificateCode: 'SEC-BAT-401',
    certificateSummary: 'Academy coursework in impact-tool awareness, policy, inspection, accountability, and documentation.',
  },
  {
    id: 'oc-spray',
    title: 'OC Spray Awareness & Response',
    kicker: 'EQUIPMENT / 05',
    description: 'Safety-first awareness of OC spray, exposure response, storage, policy, and after-action documentation.',
    duration: '5 hours',
    lessons: 5,
    price: 85,
    progress: 0,
    status: 'Ready to start',
    image: imageSet.instructor,
    imageCredit: 'Unsplash / LinkedIn Sales Solutions',
    tag: 'Equipment',
    accent: 'blue',
    enrolled: false,
    certificateName: 'OC Spray Awareness & Response — Course Completion Certificate',
    certificateCode: 'SEC-OCS-402',
    certificateSummary: 'Academy coursework in OC spray awareness, safety considerations, policy, exposure response, and reporting.',
  },
  {
    id: 'first-aid',
    title: 'First Aid / CPR / AED',
    kicker: 'SAFETY / 06',
    description: 'A practical emergency-readiness course covering first response priorities, scene awareness, and care documentation.',
    duration: '8 hours',
    lessons: 6,
    price: 145,
    progress: 0,
    status: 'Ready to start',
    image: imageSet.technology,
    imageCredit: 'Unsplash / John Schnobrich',
    tag: 'Safety',
    accent: 'mint',
    enrolled: false,
    certificateName: 'First Aid / CPR / AED — Course Completion Certificate',
    certificateCode: 'SEC-FST-403',
    certificateSummary: 'Academy coursework in first response priorities, emergency communication, care awareness, and documentation.',
  },
  {
    id: 'defensive-tactics',
    title: 'Defensive Tactics & Positioning',
    kicker: 'RESPONSE / 07',
    description: 'Decision-making, distance, positioning, communication, and safe response concepts for private security work.',
    duration: '10 hours',
    lessons: 7,
    price: 165,
    progress: 0,
    status: 'Ready to start',
    image: imageSet.team,
    imageCredit: 'Unsplash / Team collaboration',
    tag: 'Response',
    accent: 'amber',
    enrolled: false,
    certificateName: 'Defensive Tactics & Positioning — Course Completion Certificate',
    certificateCode: 'SEC-DFT-404',
    certificateSummary: 'Academy coursework in positioning, distance, communication, de-escalation, and accountable response decisions.',
  },
  {
    id: 'patrol',
    title: 'Patrol, Observation & Presence',
    kicker: 'FIELD / 08',
    description: 'Build a disciplined patrol routine through observation, professional presence, route awareness, and handoffs.',
    duration: '7 hours',
    lessons: 6,
    price: 115,
    progress: 0,
    status: 'Ready to start',
    image: imageSet.hero,
    imageCredit: 'Unsplash / Working team',
    tag: 'Field skills',
    accent: 'blue',
    enrolled: false,
    certificateName: 'Patrol, Observation & Presence — Course Completion Certificate',
    certificateCode: 'SEC-PAT-405',
    certificateSummary: 'Academy coursework in patrol habits, observation, professional presence, route awareness, and shift handoffs.',
  },
  {
    id: 'incident-reporting',
    title: 'Incident Reporting & Documentation',
    kicker: 'RECORDS / 09',
    description: 'Write clear, useful incident records with timelines, observations, handoffs, and evidence-minded detail.',
    duration: '6 hours',
    lessons: 5,
    price: 105,
    progress: 0,
    status: 'Ready to start',
    image: imageSet.classroom,
    imageCredit: 'Unsplash / Campaign Creators',
    tag: 'Reporting',
    accent: 'mint',
    enrolled: false,
    certificateName: 'Incident Reporting & Documentation — Course Completion Certificate',
    certificateCode: 'SEC-INC-406',
    certificateSummary: 'Academy coursework in factual writing, timelines, evidence-minded notes, shift handoffs, and record quality.',
  },
  {
    id: 'access-control',
    title: 'Access Control & Visitor Management',
    kicker: 'OPERATIONS / 10',
    description: 'Entry procedures, visitor handling, credential awareness, escalation paths, and accurate access records.',
    duration: '6 hours',
    lessons: 5,
    price: 105,
    progress: 0,
    status: 'Ready to start',
    image: imageSet.technology,
    imageCredit: 'Unsplash / John Schnobrich',
    tag: 'Operations',
    accent: 'blue',
    enrolled: false,
    certificateName: 'Access Control & Visitor Management — Course Completion Certificate',
    certificateCode: 'SEC-ACC-407',
    certificateSummary: 'Academy coursework in entry procedures, visitor management, credential awareness, escalation, and recordkeeping.',
  },
  {
    id: 'de-escalation',
    title: 'De-escalation & Verbal Communication',
    kicker: 'COMMUNICATION / 11',
    description: 'Use clear language, calm presence, boundaries, and escalation judgment to move difficult interactions forward.',
    duration: '5 hours',
    lessons: 5,
    price: 95,
    progress: 0,
    status: 'Ready to start',
    image: imageSet.team,
    imageCredit: 'Unsplash / Team collaboration',
    tag: 'Communication',
    accent: 'mint',
    enrolled: false,
    certificateName: 'De-escalation & Verbal Communication — Course Completion Certificate',
    certificateCode: 'SEC-DES-408',
    certificateSummary: 'Academy coursework in calm communication, boundaries, listening, escalation judgment, and professional presence.',
  },
  {
    id: 'emergency-response',
    title: 'Emergency Response & Scene Management',
    kicker: 'RESPONSE / 12',
    description: 'Coordinate the first minutes of an incident through communication, scene awareness, priorities, and handoff.',
    duration: '8 hours',
    lessons: 6,
    price: 135,
    progress: 0,
    status: 'Ready to start',
    image: imageSet.hero,
    imageCredit: 'Unsplash / Working team',
    tag: 'Emergency',
    accent: 'amber',
    enrolled: false,
    certificateName: 'Emergency Response & Scene Management — Course Completion Certificate',
    certificateCode: 'SEC-EMR-409',
    certificateSummary: 'Academy coursework in incident priorities, communications, scene awareness, coordination, and handoff.',
  },
  {
    id: 'firearms-safety',
    title: 'Firearms Safety & Accountability',
    kicker: 'ARMED TRACK / 13',
    description: 'Safety, storage, policy awareness, judgment, equipment accountability, and documentation for armed security personnel.',
    duration: '12 hours',
    lessons: 8,
    price: 225,
    progress: 0,
    status: 'Ready to start',
    image: imageSet.instructor,
    imageCredit: 'Unsplash / LinkedIn Sales Solutions',
    tag: 'Armed track',
    accent: 'blue',
    enrolled: false,
    certificateName: 'Firearms Safety & Accountability — Course Completion Certificate',
    certificateCode: 'SEC-FIR-410',
    certificateSummary: 'Academy coursework in safe handling principles, storage, policy awareness, judgment, accountability, and documentation.',
  },
]

const sessions: Session[] = [
  {
    id: 's1',
    title: 'Core Subjects / live review',
    date: 'Aug 29',
    day: 'Today',
    time: '6:00–8:00 PM',
    provider: 'Zoom',
    state: 'Live today',
    spots: '18 / 24 enrolled',
    mode: 'Interactive classroom',
    link: 'https://zoom.us/rec/share/v-J0A7Ty_zhJWs_d7FHcB7QAWYf4X6a81HUY-6YEzh3AMtaWp6X4Drtnh3VzSXsS',
  },
  {
    id: 's2',
    title: 'Incident reporting lab',
    date: 'Sep 02',
    day: 'Tue',
    time: '6:30–7:30 PM',
    provider: 'YouTube Live',
    state: 'Upcoming',
    spots: 'Broadcast session',
    mode: 'Instructor broadcast',
    link: 'https://www.youtube.com/watch?v=PtCoqlnDXlg',
  },
  {
    id: 's3',
    title: 'Electronic security walkthrough',
    date: 'Sep 05',
    day: 'Fri',
    time: '10:00–11:30 AM',
    provider: 'Zoom',
    state: 'Upcoming',
    spots: '9 / 18 enrolled',
    mode: 'Interactive classroom',
    link: 'https://zoom.us/rec/share/v-J0A7Ty_zhJWs_d7FHcB7QAWYf4X6a81HUY-6YEzh3AMtaWp6X4Drtnh3VzSXsS',
  },
]

const roleLabels: Record<Role, string> = {
  admin: 'Academy admin',
  staff: 'Staff / instructor',
  applicant: 'Applicant',
  employee: 'Employee learner',
}

const userNames: Record<Role, string> = {
  admin: 'John Ihuoma',
  staff: 'Nia Thompson',
  applicant: 'Taylor Cole',
  employee: 'Marcus Cole',
}

type DemoAccount = {
  role: Role
  label: string
  description: string
  email: string
  password: string
}

const demoAccounts: DemoAccount[] = [
  { role: 'admin', label: 'Academy admin', description: 'Full operations desk', email: 'admin@seacademy.local', password: 'admin' },
  { role: 'staff', label: 'Staff / instructor', description: 'Cohorts, people, and sessions', email: 'staff@seacademy.local', password: 'staff' },
  { role: 'applicant', label: 'Applicant portal', description: 'Assigned security learning', email: 'applicant@seacademy.local', password: 'applicant' },
  { role: 'employee', label: 'Employee learner', description: 'Training and readiness record', email: 'employee@seacademy.local', password: 'employee' },
]

function App() {
  const [loggedIn, setLoggedIn] = useState(() => new URLSearchParams(window.location.search).get('portal') === 'applicant')
  const [role, setRole] = useState<Role>('applicant')
  const [section, setSection] = useState<Section>('overview')
  const [publicView, setPublicView] = useState<PublicView>('home')
  const [publicCourseId, setPublicCourseId] = useState<string | null>(null)
  const [courses, setCourses] = useState(initialCourses)
  const [cartCourseIds, setCartCourseIds] = useState<string[]>([])
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null)
  const [sessionModal, setSessionModal] = useState<Session | null>(null)
  const [showLogin, setShowLogin] = useState(false)
  const [showCheckout, setShowCheckout] = useState<Course | null>(null)
  const [guestCheckoutIds, setGuestCheckoutIds] = useState<string[] | null>(null)
  const [showCart, setShowCart] = useState(false)
  const [showMedia, setShowMedia] = useState<Course | null>(null)
  const [showCertificate, setShowCertificate] = useState<Course | null>(null)
  const [showSupport, setShowSupport] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [supportMessages, setSupportMessages] = useState<SupportMessage[]>([{ id: 1, author: 'Secademy admin', body: 'Hi — send us a question and the academy team will follow up here.', fromAdmin: true }])
  const [settings, setSettings] = useState<AppSettings>({ sessionAlerts: true, emailReminders: true, compactDensity: false })
  const [showMobileNav, setShowMobileNav] = useState(false)
  const [toast, setToast] = useState('')
  const [query, setQuery] = useState('')
  const [featuredCourseIds] = useState(() => [...initialCourses].sort(() => Math.random() - 0.5).slice(0, 3).map((course) => course.id))

  const isAdmin = role === 'admin' || role === 'staff'
  const userFullName = userNames[role]
  const displayName = userFullName.split(' ')[0]
  const visibleCourses = useMemo(() => {
    if (!query.trim()) return courses
    const normalized = query.toLowerCase()
    return courses.filter((course) => `${course.title} ${course.description} ${course.tag}`.toLowerCase().includes(normalized))
  }, [courses, query])
  const featuredCourses = featuredCourseIds.map((id) => courses.find((course) => course.id === id)).filter((course): course is Course => Boolean(course))
  const cartCourses = courses.filter((course) => cartCourseIds.includes(course.id))

  function notify(message: string) {
    setToast(message)
    window.setTimeout(() => setToast(''), 2800)
  }

  function enterDemo(nextRole: Role) {
    setRole(nextRole)
    setLoggedIn(true)
    setShowLogin(false)
    setSection('overview')
    notify(`${roleLabels[nextRole]} demo loaded`)
  }

  function openPortal(nextRole: Role = role) {
    if (!loggedIn) {
      setRole(nextRole)
      setShowLogin(true)
      return
    }
    setRole(nextRole)
    setSection('overview')
  }

  function openLearnerPortalWindow() {
    const portalUrl = new URL(window.location.href)
    portalUrl.searchParams.set('portal', 'applicant')
    const portalWindow = window.open(portalUrl.toString(), '_blank', 'noopener,noreferrer')
    if (!portalWindow) openPortal('applicant')
  }

  function goHome(sectionId?: string) {
    setPublicView('home')
    setPublicCourseId(null)
    if (sectionId) window.setTimeout(() => document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' }), 0)
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function openStandaloneCourses() {
    setPublicView('standalone')
    setPublicCourseId(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function openPublicCourse(course: Course) {
    setPublicCourseId(course.id)
    setPublicView('course')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function addToCart(course: Course) {
    setCartCourseIds((current) => current.includes(course.id) ? current : [...current, course.id])
    notify(`${course.title} added to cart`)
  }

  function startGuestCheckout(ids: string[]) {
    if (!ids.length) {
      notify('Add a course before checking out')
      return
    }
    setShowCart(false)
    setGuestCheckoutIds(ids)
  }

  function completeGuestCheckout() {
    setCartCourseIds([])
    setGuestCheckoutIds(null)
    notify('Guest checkout complete — your demo enrollment is confirmed')
  }

  function sendSupportMessage(body: string) {
    const trimmed = body.trim()
    if (!trimmed) return
    setSupportMessages((current) => [...current, { id: Date.now(), author: userFullName, body: trimmed }])
    notify('Message sent to the academy admin')
  }

  function exitDemo() {
    if (new URLSearchParams(window.location.search).has('portal')) window.history.replaceState({}, '', `${window.location.pathname}${window.location.hash}`)
    setLoggedIn(false)
    setShowMobileNav(false)
    setShowLogin(false)
    setSection('overview')
    setSelectedCourse(null)
    setSessionModal(null)
    setShowCheckout(null)
    setGuestCheckoutIds(null)
    setShowCart(false)
    setShowMedia(null)
    setShowCertificate(null)
    setShowSupport(false)
    setShowSettings(false)
    setPublicView('home')
    setPublicCourseId(null)
  }

  function updateProgress(courseId: string) {
    setCourses((current) => current.map((course) => course.id === courseId ? { ...course, progress: Math.min(100, course.progress + 14), status: course.progress + 14 >= 100 ? 'Completed' : 'In progress' } : course))
    notify('Lesson marked complete — progress saved locally')
  }

  function completeCheckout(course: Course) {
    setCourses((current) => current.map((item) => item.id === course.id ? { ...item, enrolled: true, status: 'In progress', progress: Math.max(item.progress, 8) } : item))
    setShowCheckout(null)
    notify(`Demo enrollment confirmed for ${course.title}`)
  }

  if (!loggedIn) {
    return (
      <>
        <PublicSite publicView={publicView} selectedCourse={publicCourseId ? courses.find((course) => course.id === publicCourseId) ?? null : null} featuredCourses={featuredCourses} courses={courses} cartCount={cartCourses.length} onOpenLogin={() => setShowLogin(true)} onOpenPortal={openLearnerPortalWindow} onGoHome={goHome} onOpenCourses={openStandaloneCourses} onOpenCourse={openPublicCourse} onAddToCart={addToCart} onBuyNow={(course) => startGuestCheckout([course.id])} onOpenCart={() => setShowCart(true)} />
        {showLogin && <LoginModal onClose={() => setShowLogin(false)} onEnter={enterDemo} />}
        {showCart && <GuestCartModal courses={cartCourses} onClose={() => setShowCart(false)} onRemove={(course) => setCartCourseIds((current) => current.filter((id) => id !== course.id))} onCheckout={() => startGuestCheckout(cartCourseIds)} />}
        {guestCheckoutIds && <GuestCheckoutModal courses={courses.filter((course) => guestCheckoutIds.includes(course.id))} onClose={() => setGuestCheckoutIds(null)} onComplete={completeGuestCheckout} />}
        {toast && <Toast message={toast} />}
      </>
    )
  }

  return (
    <div className={`app-shell ${showCertificate ? 'certificate-open' : ''} ${settings.compactDensity ? 'compact-density' : ''}`}>
      <aside className={`sidebar ${showMobileNav ? 'sidebar-open' : ''}`}>
        <SecademyLogo inverse compact />
        <div className="sidebar-context"><span className="eyebrow">CURRENT SPACE</span><strong>{isAdmin ? 'Operations desk' : 'Learning portal'}</strong></div>
        <nav className="side-nav" aria-label="Portal navigation">
          <SideNavItem icon={<LayoutDashboard size={17} />} label="Overview" active={section === 'overview'} onClick={() => { setSection('overview'); setShowMobileNav(false) }} />
          <SideNavItem icon={<BookOpen size={17} />} label="My courses" active={section === 'courses'} onClick={() => { setSection('courses'); setShowMobileNav(false) }} />
          <SideNavItem icon={<CalendarDays size={17} />} label="Schedule" active={section === 'schedule'} onClick={() => { setSection('schedule'); setShowMobileNav(false) }} />
          {isAdmin && <SideNavItem icon={<UsersRound size={17} />} label="People" active={section === 'people'} onClick={() => { setSection('people'); setShowMobileNav(false) }} />}
          {isAdmin && <SideNavItem icon={<CreditCard size={17} />} label="Payments" active={section === 'billing'} onClick={() => { setSection('billing'); setShowMobileNav(false) }} />}
          {isAdmin && <SideNavItem icon={<Video size={17} />} label="Content & video" active={section === 'content'} onClick={() => { setSection('content'); setShowMobileNav(false) }} />}
        </nav>
        <div className="sidebar-bottom">
          <button className="support-card" onClick={() => setShowSupport(true)}><span className="support-icon"><Headphones size={16} /></span><div><strong>Need a hand?</strong><small>Message academy staff</small></div><ArrowUpRight size={15} /></button>
          <button className="side-link" onClick={() => setShowSettings(true)}><Settings size={17} /> Settings</button>
          <button className="side-link" onClick={exitDemo}><LogOut size={17} /> Exit demo</button>
        </div>
      </aside>

      <main className="main-shell">
        <header className="topbar">
          <div className="topbar-leading"><button className="mobile-menu" onClick={() => setShowMobileNav((value) => !value)} aria-label="Toggle navigation"><Menu size={20} /></button><button className="portal-back" onClick={exitDemo}><ArrowLeft size={16} /><span>Back to site</span></button><div className="crumbs"><span>Secademy</span><ChevronDown size={14} /><strong>{isAdmin ? 'Operations desk' : 'Learning portal'}</strong></div></div>
          <div className="topbar-actions">
            <span className="demo-pill"><span className="live-dot" /> demo mode</span>
            <button className="icon-button" aria-label="Notifications" onClick={() => notify('No new notifications')}><Bell size={18} /><span className="notification-badge">2</span></button>
            <div className="user-menu"><span className="avatar">{displayName.slice(0, 1)}</span><div><strong>{userFullName}</strong><small>{roleLabels[role]}</small></div><ChevronDown size={14} /></div>
          </div>
        </header>
        <div className="page-wrap">
          {section === 'overview' && <Dashboard role={role} displayName={displayName} courses={courses} sessions={sessions} onCourse={setSelectedCourse} onSection={setSection} onMedia={setShowMedia} onSession={setSessionModal} onUpdateProgress={updateProgress} onNotify={notify} />}
          {section === 'courses' && <CoursesPage courses={visibleCourses} query={query} onQuery={setQuery} onCourse={setSelectedCourse} onMedia={setShowMedia} onCheckout={setShowCheckout} />}
          {section === 'schedule' && <SchedulePage isAdmin={isAdmin} sessions={sessions} onSession={setSessionModal} onNotify={notify} />}
          {section === 'people' && isAdmin && <PeoplePage onNotify={notify} />}
          {section === 'billing' && isAdmin && <BillingPage onNotify={notify} />}
          {section === 'content' && isAdmin && <ContentPage courses={courses} onNotify={notify} />}
        </div>
      </main>

      {selectedCourse && <CourseDrawer course={selectedCourse} onClose={() => setSelectedCourse(null)} onMedia={setShowMedia} onUpdateProgress={updateProgress} onCheckout={setShowCheckout} onCertificate={setShowCertificate} />}
      {sessionModal && <SessionModal session={sessionModal} onClose={() => setSessionModal(null)} onNotify={notify} />}
      {showCheckout && <CheckoutModal course={showCheckout} onClose={() => setShowCheckout(null)} onComplete={completeCheckout} />}
      {showMedia && <MediaModal course={showMedia} onClose={() => setShowMedia(null)} onComplete={() => updateProgress(showMedia.id)} />}
      {showCertificate && <CertificateModal course={showCertificate} userName={userFullName} onClose={() => setShowCertificate(null)} />}
      {showSupport && <SupportModal messages={supportMessages} onClose={() => setShowSupport(false)} onSend={sendSupportMessage} isAdmin={isAdmin} />}
      {showSettings && <SettingsModal role={role} settings={settings} onClose={() => setShowSettings(false)} onSave={(nextSettings) => { setSettings(nextSettings); setShowSettings(false); notify('Settings saved locally for this demo') }} />}
      {toast && <Toast message={toast} />}
    </div>
  )
}

function SecademyLogo({ inverse = false, compact = false }: { inverse?: boolean; compact?: boolean }) {
  return <img className={`secademy-logo ${inverse ? 'inverse' : ''} ${compact ? 'compact' : ''}`} src={inverse ? '/secademy-logo-light.svg' : '/secademy-logo.svg'} alt="Secademy security academy" />
}

type PublicSiteProps = {
  publicView: PublicView
  selectedCourse: Course | null
  featuredCourses: Course[]
  courses: Course[]
  cartCount: number
  onOpenLogin: () => void
  onOpenPortal: () => void
  onGoHome: (sectionId?: string) => void
  onOpenCourses: () => void
  onOpenCourse: (course: Course) => void
  onAddToCart: (course: Course) => void
  onBuyNow: (course: Course) => void
  onOpenCart: () => void
}

function PublicSite({ publicView, selectedCourse, featuredCourses, courses, cartCount, onOpenLogin, onOpenPortal, onGoHome, onOpenCourses, onOpenCourse, onAddToCart, onBuyNow, onOpenCart }: PublicSiteProps) {
  return <div className="public-site"><PublicNav cartCount={cartCount} onOpenLogin={onOpenLogin} onOpenCart={onOpenCart} onGoHome={onGoHome} onOpenCourses={onOpenCourses} /><main>{publicView === 'home' && <HomePublicSite featuredCourses={featuredCourses} onOpenPortal={onOpenPortal} onOpenCourses={onOpenCourses} onOpenCourse={onOpenCourse} onGoHome={onGoHome} />}{publicView === 'standalone' && <StandaloneCoursesPage courses={courses} onOpenCourse={onOpenCourse} onAddToCart={onAddToCart} onOpenCart={onOpenCart} />}{publicView === 'course' && selectedCourse && <StandaloneCourseDetailPage course={selectedCourse} onBack={onOpenCourses} onAddToCart={onAddToCart} onBuyNow={onBuyNow} onOpenCart={onOpenCart} />}</main><PublicFooter /></div>
}

function PublicNav({ cartCount, onOpenLogin, onOpenCart, onGoHome, onOpenCourses }: { cartCount: number; onOpenLogin: () => void; onOpenCart: () => void; onGoHome: (sectionId?: string) => void; onOpenCourses: () => void }) {
  return <header className="public-nav"><button className="brand-button" onClick={() => onGoHome()}><SecademyLogo /></button><nav><button className="public-nav-link" onClick={() => onGoHome('programs')}>Programs</button><button className="public-nav-link" onClick={onOpenCourses}>Standalone courses</button><button className="public-nav-link" onClick={() => onGoHome('schedule')}>Schedule</button><button className="public-nav-link" onClick={() => onGoHome('approach')}>Approach</button></nav><div className="public-nav-actions"><button className="button button-ghost cart-button" onClick={onOpenCart}><ShoppingBag size={15} /> Cart {cartCount > 0 && <span className="cart-count">{cartCount}</span>}</button><button className="button button-ghost nav-login" onClick={onOpenLogin}><LockKeyhole size={15} /> Sign in</button><button className="mobile-nav-login" onClick={onOpenLogin}><LockKeyhole size={17} /></button></div></header>
}

function PublicFooter() {
  return <footer className="public-footer"><SecademyLogo /><span>Demo concept · Landover, Maryland</span><span>Images are content references, not design references.</span></footer>
}

function HomePublicSite({ featuredCourses, onOpenPortal, onOpenCourses, onOpenCourse, onGoHome }: { featuredCourses: Course[]; onOpenPortal: () => void; onOpenCourses: () => void; onOpenCourse: (course: Course) => void; onGoHome: (sectionId?: string) => void }) {
  return <>
    <section className="hero-section">
      <div className="hero-copy"><div className="eyebrow-row"><span className="status-chip"><span className="live-dot" /> ENROLLMENT OPEN</span><span className="mono-label">PG COUNTY / LANDOVER</span></div><h1>Security training with a <em>clear next step.</em></h1><p className="hero-lede">Practical readiness for the people who protect places, people, and operations. Learn online, attend live, and keep every milestone in one place.</p><div className="hero-actions"><button className="button button-primary" onClick={onOpenCourses}>Explore standalone courses <ArrowRight size={17} /></button><button className="text-button" onClick={onOpenPortal}>Open learner demo <ArrowUpRight size={16} /></button></div><div className="hero-proof"><div className="proof-item"><strong>13</strong><span>standalone courses</span></div><div className="proof-divider" /><div className="proof-item"><strong>5–32</strong><span>hour pathways</span></div><div className="proof-divider" /><div className="proof-item"><strong>24/7</strong><span>portal access</span></div></div></div>
      <div className="hero-visual"><img src={imageSet.hero} alt="Professionals collaborating in a training room" /><div className="image-shade" /><div className="hero-image-label"><span className="image-index">01 / 03</span><strong>Ready for the shift.</strong><span>Training that stays close to the work.</span></div></div>
    </section>

    <section className="signal-band"><div><span className="signal-number">01</span><strong>Structured learning</strong><span>Know what is next, what is due, and what is complete.</span></div><div><span className="signal-number">02</span><strong>Live when it matters</strong><span>Attend instructor sessions without losing the record.</span></div><div><span className="signal-number">03</span><strong>One source of truth</strong><span>Progress, attendance, and completion in one portal.</span></div></section>

    <section className="section-block programs-section" id="programs"><div className="section-heading"><div><span className="eyebrow">STANDALONE COURSE BOARD</span><h2>Three useful starting points.</h2></div><button className="text-button" onClick={onOpenCourses}>View all standalone courses <ArrowRight size={16} /></button></div><div className="public-course-grid">{featuredCourses.map((course, index) => <PublicCourseCard key={course.id} course={course} index={index} onOpen={() => onOpenCourse(course)} />)}</div></section>

    <section className="approach-section" id="approach"><div className="approach-image"><img src={imageSet.team} alt="Security professionals in a working session" /></div><div className="approach-copy"><span className="eyebrow">THE SECADEMY APPROACH</span><h2>Every lesson ends with a useful next move.</h2><p>Secademy is designed for private security teams—not police training. The experience keeps the language plain, the paths visible, and the admin work out of the learner’s way.</p><div className="approach-list"><div><span>01</span><strong>Learn</strong><small>Short modules and clear handoffs.</small></div><div><span>02</span><strong>Attend</strong><small>Live reviews with one reliable record.</small></div><div><span>03</span><strong>Show readiness</strong><small>Progress, attendance, and completion evidence.</small></div></div></div></section>

    <section className="section-block schedule-preview" id="schedule"><div className="section-heading"><div><span className="eyebrow">UP NEXT</span><h2>Live sessions that fit the shift.</h2></div><span className="small-note"><Radio size={14} /> Demo schedule</span></div><div className="public-schedule-list">{sessions.map((session) => <a className="public-session" key={session.id} href={session.link} target="_blank" rel="noreferrer"><div className="session-date"><strong>{session.date.split(' ')[1]}</strong><span>{session.date.split(' ')[0]}</span></div><div><span className="eyebrow">{session.day} / {session.time}</span><strong>{session.title}</strong><small>{session.mode} · {session.provider}</small></div><ArrowUpRight size={17} /></a>)}</div></section>

    <section className="final-cta"><div><span className="eyebrow">START WITH THE DEMO</span><h2>See the whole academy in one clean loop.</h2></div><button className="button button-light" onClick={onOpenPortal}>Enter learner portal <ArrowRight size={17} /></button></section>
  </>
}

function StandaloneCoursesPage({ courses, onOpenCourse, onAddToCart, onOpenCart }: { courses: Course[]; onOpenCourse: (course: Course) => void; onAddToCart: (course: Course) => void; onOpenCart: () => void }) {
  return <section className="standalone-page"><div className="standalone-heading"><div><span className="eyebrow">SECADEMY / STANDALONE COURSES</span><h1>Choose the next skill.</h1><p>Independent courses for private security teams. Review the class count, time per class, and cost before you add anything to your cart.</p></div><button className="button button-ghost" onClick={onOpenCart}><ShoppingBag size={15} /> Review cart</button></div><div className="standalone-grid">{courses.map((course, index) => <div className="standalone-listing" key={course.id}><PublicCourseCard course={course} index={index} onOpen={() => onOpenCourse(course)} /><button className="text-button standalone-add" onClick={() => onAddToCart(course)}>{course.enrolled ? 'Add again' : 'Add to cart'} <ShoppingBag size={14} /></button></div>)}</div></section>
}

function StandaloneCourseDetailPage({ course, onBack, onAddToCart, onBuyNow, onOpenCart }: { course: Course; onBack: () => void; onAddToCart: (course: Course) => void; onBuyNow: (course: Course) => void; onOpenCart: () => void }) {
  return <section className="standalone-detail-page"><button className="back-link" onClick={onBack}><ArrowLeft size={16} /> Back to standalone courses</button><div className="course-detail-layout"><div className="course-detail-image"><img src={course.image} alt="" /><span className={`course-tag ${course.accent}`}>{course.tag}</span></div><div className="course-detail-copy"><span className="eyebrow">{course.kicker}</span><h1>{course.title}</h1><p>{course.description}</p><div className="course-detail-facts"><div><span>CLASSES</span><strong>{course.lessons}</strong><small>guided classes</small></div><div><span>TIME / CLASS</span><strong>{estimatedClassTime(course)}</strong><small>average lesson time</small></div><div><span>TOTAL TIME</span><strong>{course.duration}</strong><small>course access</small></div><div><span>COST</span><strong>${course.price}</strong><small>one-time demo price</small></div></div><div className="course-payment-panel"><div><span className="eyebrow">COURSE PAYMENT</span><h2>Ready to reserve your seat?</h2><p>Purchase as a guest, or add this standalone course to your cart and check out with other courses.</p></div><div className="course-payment-actions"><button className="button button-primary" onClick={() => onBuyNow(course)}><CreditCard size={15} /> Checkout as guest</button><button className="button button-ghost" onClick={() => onAddToCart(course)}><ShoppingBag size={15} /> Add to cart</button><button className="text-button" onClick={onOpenCart}>View cart <ArrowRight size={15} /></button></div></div></div></div></section>
}

function estimatedClassTime(course: Course) {
  const totalMinutes = Math.round((Number.parseInt(course.duration, 10) * 60) / course.lessons)
  if (totalMinutes < 60) return `${totalMinutes} min`
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60
  return minutes ? `${hours} hr ${minutes} min` : `${hours} hr`
}

function PublicCourseCard({ course, index, onOpen }: { course: Course; index: number; onOpen: () => void }) {
  return <button className={`public-course-card accent-${course.accent}`} onClick={onOpen}><div className="public-card-image"><img src={course.image} alt="" /><span className="card-index">{String(index + 1).padStart(2, '0')}</span><span className="card-arrow"><ArrowUpRight size={17} /></span></div><div className="public-card-copy"><span className="eyebrow">{course.kicker}</span><h3>{course.title}</h3><p>{course.description}</p><div className="card-meta"><span>{course.duration}</span><span>{course.lessons} classes</span><span>${course.price}</span></div></div></button>
}

function GuestCartModal({ courses, onClose, onRemove, onCheckout }: { courses: Course[]; onClose: () => void; onRemove: (course: Course) => void; onCheckout: () => void }) {
  const total = courses.reduce((sum, course) => sum + course.price, 0)
  return <div className="modal-backdrop"><div className="modal-card guest-cart-modal"><button className="modal-close" onClick={onClose} aria-label="Close cart"><X size={18} /></button><span className="eyebrow">GUEST CART</span><h2>Your course cart.</h2><p>Keep courses together and check out locally without creating an account.</p>{courses.length ? <div className="cart-line-items">{courses.map((course) => <div className="cart-line-item" key={course.id}><img src={course.image} alt="" /><div><strong>{course.title}</strong><small>{course.lessons} classes · {course.duration}</small></div><b>${course.price}</b><button className="small-icon-button" onClick={() => onRemove(course)} aria-label={`Remove ${course.title}`}><Trash2 size={15} /></button></div>)}</div> : <div className="empty-cart"><ShoppingBag size={20} /><strong>Your cart is empty.</strong><span>Choose a standalone course to get started.</span></div>}<div className="cart-total"><span>Total</span><strong>${total}</strong></div><div className="cart-actions"><button className="button button-ghost" onClick={onClose}>Continue browsing</button><button className="button button-primary" onClick={onCheckout} disabled={!courses.length}><CreditCard size={15} /> Checkout as guest</button></div></div></div>
}

function GuestCheckoutModal({ courses, onClose, onComplete }: { courses: Course[]; onClose: () => void; onComplete: () => void }) {
  const total = courses.reduce((sum, course) => sum + course.price, 0)
  return <div className="modal-backdrop"><div className="modal-card guest-checkout-modal"><button className="modal-close" onClick={onClose} aria-label="Close checkout"><X size={18} /></button><span className="eyebrow">GUEST CHECKOUT / LOCAL DEMO</span><h2>Complete your enrollment.</h2><p>Enter demo details below. This local flow does not send payment data or charge a card.</p><div className="checkout-items">{courses.map((course) => <div key={course.id}><span>{course.title}</span><strong>${course.price}</strong></div>)}</div><form className="guest-checkout-form" onSubmit={(event) => { event.preventDefault(); onComplete() }}><label className="field-label">Full name<input required defaultValue="Guest learner" /></label><label className="field-label">Email<input required type="email" defaultValue="guest@example.com" /></label><label className="field-label">Card number<input required inputMode="numeric" placeholder="4242 4242 4242 4242" /></label><div className="checkout-field-grid"><label className="field-label">Expiry<input required placeholder="MM / YY" /></label><label className="field-label">CVC<input required inputMode="numeric" placeholder="123" /></label></div><div className="checkout-footnote"><LockKeyhole size={14} /> Demo payment only · no card is charged</div><button className="button button-primary full-button" type="submit"><CreditCard size={16} /> Pay ${total} and enroll</button></form></div></div>
}

function SupportModal({ messages, onClose, onSend, isAdmin }: { messages: SupportMessage[]; onClose: () => void; onSend: (body: string) => void; isAdmin: boolean }) {
  const [draft, setDraft] = useState('')
  function submitMessage(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!draft.trim()) return
    onSend(draft)
    setDraft('')
  }
  return <div className="modal-backdrop"><div className="modal-card support-modal"><button className="modal-close" onClick={onClose} aria-label="Close messages"><X size={18} /></button><span className="eyebrow">{isAdmin ? 'ADMIN INBOX' : 'ACADEMY SUPPORT'}</span><h2>{isAdmin ? 'Support messages.' : 'Message academy staff.'}</h2><p>{isAdmin ? 'Messages from learners appear here in the shared demo thread.' : 'Send a question to the academy admin. Replies stay in this local demo thread.'}</p><div className="support-thread">{messages.map((message) => <div className={`support-message ${message.fromAdmin ? 'from-admin' : ''}`} key={message.id}><span>{message.author}</span><p>{message.body}</p></div>)}</div><form className="support-compose" onSubmit={submitMessage}><input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder={isAdmin ? 'Reply to the thread' : 'Type your message'} aria-label="Message academy staff" /><button className="button button-primary" type="submit"><Send size={15} /> Send</button></form></div></div>
}

function SettingsModal({ role, settings, onClose, onSave }: { role: Role; settings: AppSettings; onClose: () => void; onSave: (settings: AppSettings) => void }) {
  const [draft, setDraft] = useState(settings)
  return <div className="modal-backdrop"><div className="modal-card settings-modal"><button className="modal-close" onClick={onClose} aria-label="Close settings"><X size={18} /></button><span className="eyebrow">{roleLabels[role].toUpperCase()} / SETTINGS</span><h2>Set your preferences.</h2><p>These controls are saved locally in the demo and are available in every workspace.</p><div className="settings-list"><label className="setting-row"><span><strong>Session alerts</strong><small>Show a reminder before live sessions.</small></span><input type="checkbox" checked={draft.sessionAlerts} onChange={(event) => setDraft({ ...draft, sessionAlerts: event.target.checked })} /></label><label className="setting-row"><span><strong>Email reminders</strong><small>Keep due dates and follow-ups visible.</small></span><input type="checkbox" checked={draft.emailReminders} onChange={(event) => setDraft({ ...draft, emailReminders: event.target.checked })} /></label><label className="setting-row"><span><strong>Compact density</strong><small>Reduce spacing across portal panels.</small></span><input type="checkbox" checked={draft.compactDensity} onChange={(event) => setDraft({ ...draft, compactDensity: event.target.checked })} /></label></div><button className="button button-primary full-button" onClick={() => onSave(draft)}><Save size={15} /> Save settings</button></div></div>
}

function LoginModal({ onClose, onEnter }: { onClose: () => void; onEnter: (role: Role) => void }) {
  return <div className="modal-backdrop"><div className="login-modal modal-card"><button className="modal-close" onClick={onClose} aria-label="Close"><X size={18} /></button><span className="eyebrow">DEMO ACCESS</span><h2>Log in to a workspace.</h2><p>Use one of these preloaded demo logins. Nothing is sent to a real authentication service.</p><div className="login-account-grid">{demoAccounts.map((account) => <div className={`login-account-card account-${account.role}`} key={account.role}><div className="login-account-header"><span className={`role-icon ${account.role === 'admin' ? 'dark' : account.role === 'staff' ? 'amber' : account.role === 'employee' ? 'mint' : 'blue'}`}>{account.role === 'admin' ? <ShieldCheck size={18} /> : account.role === 'staff' ? <UsersRound size={18} /> : account.role === 'employee' ? <BadgeCheck size={18} /> : <UserRound size={18} />}</span><div><strong>{account.label}</strong><small>{account.description}</small></div></div><label className="login-field">Email<input type="text" value={account.email} readOnly /></label><label className="login-field">Password<input type="text" value={account.password} readOnly /></label><button className="button button-primary full-button" onClick={() => onEnter(account.role)}>Log in <ArrowRight size={15} /></button></div>)}</div><div className="demo-note"><Sparkles size={15} /><span>Demo mode uses local browser state. These credentials are for this preview only.</span></div></div></div>
}

function Dashboard({ role, displayName, courses, sessions: schedule, onCourse, onSection, onMedia, onSession, onUpdateProgress, onNotify }: { role: Role; displayName: string; courses: Course[]; sessions: Session[]; onCourse: (course: Course) => void; onSection: (section: Section) => void; onMedia: (course: Course) => void; onSession: (session: Session) => void; onUpdateProgress: (id: string) => void; onNotify: (message: string) => void }) {
  const isAdmin = role === 'admin' || role === 'staff'
  const learnerCourses = courses.filter((course) => course.enrolled)
  const dashboardCourses = learnerCourses.length ? learnerCourses : courses
  const activeCourse = dashboardCourses.find((course) => course.progress > 0 && course.progress < 100) ?? dashboardCourses[0]
  const overallProgress = Math.round(dashboardCourses.reduce((sum, course) => sum + course.progress, 0) / dashboardCourses.length)
  return <>
    <div className="page-header"><div><span className="eyebrow">{isAdmin ? 'OPERATIONS DESK' : 'LEARNING PORTAL'}</span><h1>{isAdmin ? 'Keep the academy moving.' : `Good morning, ${displayName}.`}</h1><p>{isAdmin ? 'A focused view of people, programs, and the next operational decision.' : 'Your next useful move is already queued up.'}</p></div><div className="page-header-actions"><button className="button button-ghost" onClick={() => onNotify('Help center opened in demo mode')}><CircleHelp size={16} /> Help</button>{isAdmin && <button className="button button-primary" onClick={() => onSection('content')}><Plus size={17} /> Add content</button>}</div></div>
    {isAdmin ? <AdminDashboard courses={courses} schedule={schedule} overallProgress={overallProgress} onCourse={onCourse} onSection={onSection} onSession={onSession} onNotify={onNotify} /> : <LearnerDashboard courses={dashboardCourses} schedule={schedule} activeCourse={activeCourse} overallProgress={overallProgress} onCourse={onCourse} onSection={onSection} onMedia={onMedia} onSession={onSession} onUpdateProgress={onUpdateProgress} />}
  </>
}

function LearnerDashboard({ courses, schedule, activeCourse, overallProgress, onCourse, onSection, onMedia, onSession, onUpdateProgress }: { courses: Course[]; schedule: Session[]; activeCourse: Course; overallProgress: number; onCourse: (course: Course) => void; onSection: (section: Section) => void; onMedia: (course: Course) => void; onSession: (session: Session) => void; onUpdateProgress: (id: string) => void }) {
  return <>
    <div className="learner-summary"><div className="summary-main"><div className="summary-label"><span className="signal-orb" /> CURRENT PATH</div><h2>{activeCourse.title}</h2><p>Module 06 <span>·</span> Incident documentation and handoff</p><div className="progress-line"><span style={{ width: `${activeCourse.progress}%` }} /></div><div className="progress-meta"><span>{activeCourse.progress}% complete</span><span>4 modules remaining</span></div><div className="summary-actions"><button className="button button-light" onClick={() => onMedia(activeCourse)}><Play size={15} fill="currentColor" /> Continue lesson</button><button className="text-button light-text" onClick={() => onCourse(activeCourse)}>View pathway <ArrowRight size={15} /></button></div></div><div className="summary-side"><div className="donut"><span>{overallProgress}<small>%</small></span></div><span className="eyebrow">OVERALL READINESS</span><strong>On track</strong><small>Next review in 3 days</small></div></div>
    <div className="dashboard-grid"><div className="panel upcoming-panel"><PanelHeading eyebrow="UP NEXT" title="Live schedule" action="See full schedule" onAction={() => onSection('schedule')} /><div className="mini-session featured-session" onClick={() => onSession(schedule[0])}><div className="session-date large"><strong>{schedule[0].date.split(' ')[1]}</strong><span>{schedule[0].date.split(' ')[0]}</span></div><div className="session-details"><span className="status-text live"><span className="live-dot" /> {schedule[0].state}</span><strong>{schedule[0].title}</strong><small>{schedule[0].time} · {schedule[0].provider} · {schedule[0].spots}</small></div><ArrowUpRight size={17} /></div>{schedule.slice(1).map((session) => <div className="mini-session" key={session.id} onClick={() => onSession(session)}><div className="session-date"><strong>{session.date.split(' ')[1]}</strong><span>{session.date.split(' ')[0]}</span></div><div className="session-details"><span className="status-text">{session.state}</span><strong>{session.title}</strong><small>{session.time} · {session.provider}</small></div><ArrowUpRight size={17} /></div>)}</div><div className="panel action-panel"><PanelHeading eyebrow="YOUR RECORD" title="Readiness file" action="View record" onAction={() => onSection('courses')} /><div className="record-status"><span className="status-check"><Check size={17} /></span><div><strong>Profile approved</strong><small>Identity and contact details complete</small></div><BadgeCheck size={18} className="success-icon" /></div><div className="record-status"><span className="status-check muted"><FileCheck2 size={17} /></span><div><strong>First aid record</strong><small>Upload completion evidence when ready</small></div><button className="small-icon-button" onClick={() => onUpdateProgress('core')}><Plus size={15} /></button></div><div className="record-status"><span className="status-check muted"><FileText size={17} /></span><div><strong>Manual acknowledgment</strong><small>One document needs your review</small></div><button className="small-icon-button" onClick={() => onUpdateProgress('systems')}><ArrowRight size={15} /></button></div></div></div>
    <div className="section-heading compact-heading"><div><span className="eyebrow">YOUR LIBRARY</span><h2>Keep moving.</h2></div><button className="text-button" onClick={() => onSection('courses')}>Browse all <ArrowRight size={15} /></button></div><div className="course-grid">{courses.map((course) => <CourseCard key={course.id} course={course} onOpen={() => onCourse(course)} onMedia={() => onMedia(course)} />)}</div>
  </>
}

function AdminDashboard({ courses, schedule, overallProgress, onCourse, onSection, onSession, onNotify }: { courses: Course[]; schedule: Session[]; overallProgress: number; onCourse: (course: Course) => void; onSection: (section: Section) => void; onSession: (session: Session) => void; onNotify: (message: string) => void }) {
  return <>
    <div className="metric-grid"><MetricCard label="Active learners" value="148" delta="+12 this month" icon={<UsersRound size={18} />} tone="blue" /><MetricCard label="Completion rate" value={`${overallProgress}%`} delta="+8.4% vs. last cohort" icon={<BadgeCheck size={18} />} tone="mint" /><MetricCard label="Live attendance" value="92%" delta="Across 6 sessions" icon={<Radio size={18} />} tone="amber" /><MetricCard label="Revenue this month" value="$8,420" delta="14 paid enrollments" icon={<CreditCard size={18} />} tone="dark" /></div>
    <div className="dashboard-grid admin-grid"><div className="panel wide-panel"><PanelHeading eyebrow="COHORT PULSE" title="Where attention goes next" action="Open people" onAction={() => onSection('people')} /><div className="cohort-table"><div className="table-head"><span>COHORT / TRACK</span><span>LEARNERS</span><span>PROGRESS</span><span>STATUS</span></div><div className="table-row"><div className="cohort-name"><span className="cohort-avatar amber-bg">C</span><div><strong>Core / August 2026</strong><small>Next live review today</small></div></div><span>24</span><div className="table-progress"><span><i style={{ width: '74%' }} /></span><small>74%</small></div><span className="pill pill-live">Active</span></div><div className="table-row"><div className="cohort-name"><span className="cohort-avatar blue-bg">A</span><div><strong>Armed / September 2026</strong><small>Enrollment closes Sep 03</small></div></div><span>18</span><div className="table-progress"><span><i style={{ width: '28%' }} /></span><small>28%</small></div><span className="pill pill-wait">Starting</span></div><div className="table-row"><div className="cohort-name"><span className="cohort-avatar mint-bg">E</span><div><strong>Electronic / self-paced</strong><small>7 learners need a nudge</small></div></div><span>9</span><div className="table-progress"><span><i style={{ width: '51%' }} /></span><small>51%</small></div><span className="pill pill-neutral">Watch</span></div></div></div><div className="panel today-panel"><PanelHeading eyebrow="TODAY" title="Staff actions" action="View calendar" onAction={() => onSection('schedule')} /><button className="action-row" onClick={() => onSession(schedule[0])}><span className="action-time">6:00 PM</span><span><strong>Open live room</strong><small>Core subjects / Zoom</small></span><ArrowRight size={16} /></button><button className="action-row" onClick={() => onSection('people')}><span className="action-time">12:30</span><span><strong>Review 3 applicants</strong><small>Pending approval queue</small></span><ArrowRight size={16} /></button><button className="action-row" onClick={() => onNotify('Cohort reminder draft opened')}><span className="action-time">4:00 PM</span><span><strong>Send cohort reminder</strong><small>18 recipients · Core review</small></span><ArrowRight size={16} /></button></div></div>
    <div className="section-heading compact-heading"><div><span className="eyebrow">PROGRAM HEALTH</span><h2>Content at a glance.</h2></div><button className="text-button" onClick={() => onSection('content')}>Manage content <ArrowRight size={15} /></button></div><div className="course-grid admin-course-grid">{courses.map((course) => <CourseCard key={course.id} course={course} admin onOpen={() => onCourse(course)} onMedia={() => onNotify(`${course.title} preview opened`)} />)}</div></>
}

function CoursesPage({ courses, query, onQuery, onCourse, onMedia, onCheckout }: { courses: Course[]; query: string; onQuery: (query: string) => void; onCourse: (course: Course) => void; onMedia: (course: Course) => void; onCheckout: (course: Course) => void }) {
  return <><div className="page-header"><div><span className="eyebrow">PROGRAM LIBRARY</span><h1>Find the right track.</h1><p>Clear programs for clear roles. Open a course to see the path, live sessions, and completion requirements.</p></div><div className="page-header-actions"><button className="button button-ghost" onClick={() => onCheckout(courses[0])}><CreditCard size={16} /> Demo checkout</button></div></div><div className="library-toolbar"><div className="search-box"><Search size={17} /><input value={query} onChange={(event) => onQuery(event.target.value)} placeholder="Search programs" /></div><button className="filter-button"><SlidersHorizontal size={16} /> All tracks <ChevronDown size={15} /></button><span className="toolbar-count">{courses.length} programs</span></div><div className="course-grid full-library">{courses.map((course) => <CourseCard key={course.id} course={course} onOpen={() => onCourse(course)} onMedia={() => onMedia(course)} />)}</div><div className="library-callout"><div className="callout-icon"><Zap size={19} /></div><div><span className="eyebrow">NEED A CUSTOM PATH?</span><strong>Staff can assign a course, cohort, or individual module.</strong><small>Ask the academy team to set up a learning plan around your role.</small></div><ArrowRight size={17} /></div></>
}

function SchedulePage({ isAdmin, sessions: schedule, onSession, onNotify }: { isAdmin: boolean; sessions: Session[]; onSession: (session: Session) => void; onNotify: (message: string) => void }) {
  return <><div className="page-header"><div><span className="eyebrow">SCHEDULE</span><h1>Make time for readiness.</h1><p>Live reviews, broadcast sessions, and the next place you need to be.</p></div><div className="page-header-actions"><button className="button button-ghost" onClick={() => onNotify('Calendar export prepared in demo mode')}><CalendarDays size={16} /> Export calendar</button>{isAdmin && <button className="button button-primary" onClick={() => onNotify('New session form opened in demo mode')}><Plus size={17} /> Add session</button>}</div></div><div className="schedule-layout"><div className="schedule-list-panel panel"><div className="schedule-toolbar"><div><span className="eyebrow">AUGUST / SEPTEMBER 2026</span><h2>Upcoming sessions</h2></div><button className="icon-button"><CalendarDays size={17} /></button></div>{schedule.map((session) => <div className="schedule-row" key={session.id}><div className="session-date large"><strong>{session.date.split(' ')[1]}</strong><span>{session.date.split(' ')[0]}</span></div><div className="schedule-row-main"><div className="schedule-row-top"><span className={`status-text ${session.state === 'Live today' ? 'live' : ''}`}>{session.state === 'Live today' && <span className="live-dot" />}{session.state}</span><span className="provider-label"><span className={`provider-dot ${session.provider === 'Zoom' ? 'zoom' : 'youtube'}`} />{session.provider}</span></div><strong>{session.title}</strong><small>{session.day} · {session.time} · {session.mode}</small><div className="schedule-row-bottom"><span>{session.spots}</span>{isAdmin ? <button className="text-button" onClick={() => onNotify(`${session.title} edit form opened`)}>Edit session <ArrowRight size={14} /></button> : <button className="text-button" onClick={() => onSession(session)}>{session.state === 'Live today' ? 'Open live room' : 'View details'} <ArrowRight size={14} /></button>}</div></div><button className="small-icon-button" onClick={() => onSession(session)}><ArrowUpRight size={16} /></button></div>)}</div><div className="panel schedule-side-panel"><span className="eyebrow">LIVE VIDEO</span><h2>Two formats. One record.</h2><p>Interactive Zoom sessions and one-to-many YouTube Live broadcasts can live beside the same enrollment and attendance record.</p><div className="provider-card"><span className="provider-icon zoom-icon"><Video size={17} /></span><div><strong>Interactive room</strong><small>Zoom / discussion, Q&A, attendance</small></div></div><div className="provider-card"><span className="provider-icon youtube-icon"><Radio size={17} /></span><div><strong>Broadcast room</strong><small>YouTube Live / watch, replay, archive</small></div></div><div className="provider-note"><LockKeyhole size={15} /><span>Applicant demo links open public recordings. Production access can be restricted to enrolled learners.</span></div></div></div></>
}

function PeoplePage({ onNotify }: { onNotify: (message: string) => void }) {
  const people = [{ name: 'Taylor Cole', role: 'Applicant', status: 'Active', track: 'Core Subjects', progress: '68%' }, { name: 'Marcus Cole', role: 'Employee learner', status: 'Active', track: 'Armed Fundamentals', progress: '12%' }, { name: 'Alexis Brown', role: 'Applicant', status: 'Pending', track: 'Core Subjects', progress: '—' }, { name: 'Nia Thompson', role: 'Instructor', status: 'Active', track: 'Electronic Security', progress: '—' }]
  return <><div className="page-header"><div><span className="eyebrow">PEOPLE</span><h1>Keep the roster clear.</h1><p>One small team, one readable queue. Review applicants, learners, and instructors without hunting for context.</p></div><div className="page-header-actions"><button className="button button-primary" onClick={() => onNotify('Invite form opened in demo mode')}><Plus size={17} /> Invite person</button></div></div><div className="people-toolbar"><div className="search-box"><Search size={17} /><input placeholder="Search people" /></div><span className="toolbar-count">148 active learners · 3 pending reviews</span></div><div className="panel people-table"><div className="table-head"><span>PERSON</span><span>ROLE</span><span>TRACK</span><span>PROGRESS</span><span>STATUS</span></div>{people.map((person) => <div className="table-row people-row" key={person.name}><div className="cohort-name"><span className="cohort-avatar blue-bg">{person.name.split(' ').map((part) => part[0]).join('')}</span><div><strong>{person.name}</strong><small>Last activity 2 hours ago</small></div></div><span>{person.role}</span><span>{person.track}</span><span>{person.progress}</span><span className={`pill ${person.status === 'Pending' ? 'pill-wait' : 'pill-live'}`}>{person.status}</span></div>)}</div><div className="people-footer"><span>Showing 4 of 151 records</span><button className="text-button" onClick={() => onNotify('People export prepared in demo mode')}>Export roster <ArrowRight size={15} /></button></div></>
}

function BillingPage({ onNotify }: { onNotify: (message: string) => void }) {
  return <><div className="page-header"><div><span className="eyebrow">PAYMENTS</span><h1>Know what cleared.</h1><p>Stripe-ready enrollment records, kept separate from course completion and staff notes.</p></div><div className="page-header-actions"><button className="button button-ghost" onClick={() => onNotify('Stripe dashboard link opened in demo mode')}><ArrowUpRight size={16} /> Stripe dashboard</button></div></div><div className="metric-grid billing-metrics"><MetricCard label="Collected this month" value="$8,420" delta="+18.2% vs. July" icon={<CreditCard size={18} />} tone="mint" /><MetricCard label="Pending checkout" value="$1,275" delta="6 applicants" icon={<Clock3 size={18} />} tone="amber" /><MetricCard label="Refunds" value="$250" delta="1 request" icon={<FileCheck2 size={18} />} tone="blue" /><MetricCard label="Average enrollment" value="$210" delta="Across 41 payments" icon={<Sparkles size={18} />} tone="dark" /></div><div className="panel transactions-panel"><PanelHeading eyebrow="RECENT TRANSACTIONS" title="Enrollment activity" action="Export CSV" onAction={() => onNotify('Payment export prepared in demo mode')} /><div className="transaction-list"><Transaction name="Taylor Cole" course="Security Officer Core" amount="$125.00" status="Paid" date="Aug 28, 2026" /><Transaction name="Darius Lee" course="Armed Security Fundamentals" amount="$325.00" status="Paid" date="Aug 27, 2026" /><Transaction name="Alexis Brown" course="Security Officer Core" amount="$125.00" status="Pending" date="Aug 27, 2026" /><Transaction name="Nia Thompson" course="Electronic Security Systems" amount="$175.00" status="Refunded" date="Aug 24, 2026" /></div></div></>
}

function ContentPage({ courses, onNotify }: { courses: Course[]; onNotify: (message: string) => void }) {
  return <><div className="page-header"><div><span className="eyebrow">CONTENT & VIDEO</span><h1>Make the next lesson obvious.</h1><p>Manage modules, media sources, and the small details that keep learners moving.</p></div><div className="page-header-actions"><button className="button button-primary" onClick={() => onNotify('New lesson form opened in demo mode')}><Plus size={17} /> New lesson</button></div></div><div className="content-layout"><div className="panel content-list"><PanelHeading eyebrow="MEDIA INVENTORY" title="Course content" action="Upload file" onAction={() => onNotify('Upload flow opened in demo mode')} />{courses.map((course) => <div className="content-row" key={course.id}><img src={course.image} alt="" /><div><span className="eyebrow">{course.kicker}</span><strong>{course.title}</strong><small>{course.lessons} modules · {course.duration} · {course.status}</small></div><span className="content-source"><Video size={14} /> {course.id === 'systems' ? 'R2 demo file' : 'YouTube embed'}</span><button className="small-icon-button" onClick={() => onNotify(`${course.title} editor opened`)}><ArrowUpRight size={16} /></button></div>)}</div><div className="panel content-guidance"><span className="eyebrow">MEDIA RULES</span><h2>Use the right room for the right content.</h2><p>Public orientation can live on YouTube. Enrolled training can use provider-gated links, while private streaming can be connected later without changing the course record.</p><div className="guidance-rule"><span className="guidance-number">01</span><div><strong>Recorded</strong><small>Use a video ID, thumbnail, duration, and availability window.</small></div></div><div className="guidance-rule"><span className="guidance-number">02</span><div><strong>Live</strong><small>Store provider, join link, start time, and attendance state.</small></div></div><div className="guidance-rule"><span className="guidance-number">03</span><div><strong>Access</strong><small>Check enrollment before exposing a private link.</small></div></div></div></div></>
}

function CourseCard({ course, onOpen, onMedia, admin = false }: { course: Course; onOpen: () => void; onMedia: () => void; admin?: boolean }) {
  return <article className="course-card"><button className="course-card-image" onClick={onOpen}><img src={course.image} alt="" /><span className={`course-tag ${course.accent}`}>{course.tag}</span><span className="course-image-action"><ArrowUpRight size={16} /></span></button><div className="course-card-body"><div className="course-card-top"><span className="eyebrow">{course.kicker}</span><span className={`course-status ${course.status === 'Completed' ? 'completed' : ''}`}>{course.status}</span></div><button className="course-title-button" onClick={onOpen}><h3>{course.title}</h3><ArrowUpRight size={16} /></button><p>{course.description}</p><div className="course-progress"><div><span>Progress</span><strong>{course.progress}%</strong></div><span className="progress-track"><i style={{ width: `${course.progress}%` }} /></span></div><div className="card-footer"><span><Clock3 size={14} /> {course.duration}</span><span><BookOpen size={14} /> {course.lessons} modules</span>{admin ? <button className="text-button" onClick={onMedia}>Manage <ArrowRight size={14} /></button> : <button className="text-button" onClick={onMedia}>{course.progress > 0 ? 'Resume' : 'Preview'} <Play size={13} /></button>}</div></div></article>
}

function CourseDrawer({ course, onClose, onMedia, onUpdateProgress, onCheckout, onCertificate }: { course: Course; onClose: () => void; onMedia: (course: Course) => void; onUpdateProgress: (id: string) => void; onCheckout: (course: Course) => void; onCertificate: (course: Course) => void }) {
  return <div className="drawer-backdrop" onClick={onClose}><aside className="course-drawer" onClick={(event) => event.stopPropagation()}><div className="drawer-hero"><img src={course.image} alt="" /><div className="drawer-hero-overlay" /><button className="modal-close light-close" onClick={onClose} aria-label="Close"><X size={18} /></button><span className="drawer-hero-label">{course.kicker}</span><div className="drawer-hero-copy"><h2>{course.title}</h2><span>{course.duration} · {course.lessons} modules · ${course.price}</span></div></div><div className="drawer-body"><div className="drawer-status"><span className="status-check"><Check size={16} /></span><div><strong>Ready when you are</strong><small>Course access and progress are part of this demo.</small></div></div><p>{course.description}</p><div className="drawer-section-title"><span className="eyebrow">COURSE SPINE</span><span>{course.progress}% complete</span></div><div className="module-list"><ModuleRow number="01" title="Role, standards, and professional conduct" time="18 min" complete={course.progress > 10} onClick={() => onMedia(course)} /><ModuleRow number="02" title="Observation and clear reporting" time="24 min" complete={course.progress > 30} onClick={() => onMedia(course)} /><ModuleRow number="03" title="Emergency procedures and handoff" time="31 min" complete={course.progress > 55} onClick={() => onMedia(course)} /><ModuleRow number="04" title="Equipment awareness and documentation" time="22 min" complete={course.progress > 80} onClick={() => onMedia(course)} /></div><div className="drawer-actions"><button className="button button-primary full-button" onClick={() => course.progress > 0 ? onMedia(course) : onCheckout(course)}>{course.progress > 0 ? <><Play size={15} fill="currentColor" /> Continue course</> : <><CreditCard size={15} /> Enroll for ${course.price}</>}</button><button className="button button-ghost full-button certificate-button" onClick={() => onCertificate(course)}><Award size={15} /> Preview certificate</button><button className="text-button center-button" onClick={() => onUpdateProgress(course.id)}>Mark next module complete <Check size={14} /></button></div></div></aside></div>
}

function ModuleRow({ number, title, time, complete, onClick }: { number: string; title: string; time: string; complete: boolean; onClick: () => void }) {
  return <button className="module-row" onClick={onClick}><span className={`module-number ${complete ? 'done' : ''}`}>{complete ? <Check size={14} /> : number}</span><span><strong>{title}</strong><small>{complete ? 'Complete' : time}</small></span><Play size={14} /></button>
}

function SessionModal({ session, onClose, onNotify }: { session: Session; onClose: () => void; onNotify: (message: string) => void }) {
  return <div className="modal-backdrop"><div className="modal-card session-modal"><button className="modal-close" onClick={onClose} aria-label="Close"><X size={18} /></button><div className="session-modal-top"><span className={`provider-icon ${session.provider === 'Zoom' ? 'zoom-icon' : 'youtube-icon'}`}>{session.provider === 'Zoom' ? <Video size={18} /> : <Radio size={18} />}</span><div><span className="eyebrow">{session.provider} SESSION</span><h2>{session.title}</h2></div></div><div className="session-modal-meta"><div><span className="eyebrow">WHEN</span><strong>{session.day}, {session.date} · {session.time}</strong></div><div><span className="eyebrow">FORMAT</span><strong>{session.mode}</strong></div></div><div className="provider-note large-note"><LockKeyhole size={16} /><span>This applicant demo opens a public provider recording. Production links can later be restricted to enrolled learners.</span></div><a className="button button-primary full-button" href={session.link} target="_blank" rel="noreferrer" onClick={() => onNotify(`${session.provider} public recording opened`)}>{session.provider === 'Zoom' ? <><Video size={16} /> Open Zoom recording</> : <><Radio size={16} /> Watch YouTube recording</>}</a><button className="text-button center-button" onClick={() => onNotify('Session details copied')}>Copy session details <ArrowUpRight size={14} /></button></div></div>
}

function CheckoutModal({ course, onClose, onComplete }: { course: Course; onClose: () => void; onComplete: (course: Course) => void }) {
  return <div className="modal-backdrop"><div className="modal-card checkout-modal"><button className="modal-close" onClick={onClose} aria-label="Close"><X size={18} /></button><span className="eyebrow">STRIPE TEST FLOW</span><h2>Enroll in {course.title}.</h2><p>This is a no-charge demo checkout. The real build will create a Stripe Checkout Session and confirm enrollment from the webhook.</p><div className="checkout-summary"><img src={course.image} alt="" /><div><strong>{course.title}</strong><small>{course.duration} · {course.lessons} modules</small></div><b>${course.price}.00</b></div><label className="field-label">Email for receipt<input value="taylor.cole@example.com" readOnly /></label><div className="checkout-footnote"><LockKeyhole size={14} /> Test mode · No card is charged</div><button className="button button-primary full-button" onClick={() => onComplete(course)}><CreditCard size={16} /> Confirm demo enrollment</button></div></div>
}

function MediaModal({ course, onClose, onComplete }: { course: Course; onClose: () => void; onComplete: () => void }) {
  return <div className="modal-backdrop"><div className="modal-card media-modal"><div className="media-modal-top"><button className="text-button" onClick={onClose}><ArrowLeft size={15} /> Back to course</button><button className="modal-close" onClick={onClose} aria-label="Close lesson"><X size={18} /></button></div><div className="video-frame"><div className="video-frame-shade" /><img src={course.image} alt="" /><div className="fake-player"><button onClick={onComplete} aria-label="Play lesson"><Play size={27} fill="currentColor" /></button><span>Demo lesson player</span></div><div className="video-controls"><span>00:00</span><span className="video-scrubber"><i /></span><span>18:24</span></div></div><div className="media-copy"><div><span className="eyebrow">MODULE 06 / VIDEO</span><h2>Incident documentation and handoff</h2><p>Preview player for {course.title}. Connect the record to YouTube, Zoom replay, R2, or a private streaming provider when credentials are available.</p></div><div className="media-actions"><button className="button button-primary" onClick={() => { onComplete(); onClose() }}>Mark complete <Check size={15} /></button><button className="button button-ghost" onClick={onClose}>Cancel</button></div></div></div></div>
}

function CertificateModal({ course, userName, onClose }: { course: Course; userName: string; onClose: () => void }) {
  const lastName = userName.trim().split(/\s+/).slice(-1)[0] || 'Learner'

  function printCertificate() {
    const previousTitle = document.title
    const restoreTitle = () => {
      document.title = previousTitle
      window.removeEventListener('afterprint', restoreTitle)
    }
    document.title = `Secademy Certificate - ${lastName}`
    window.addEventListener('afterprint', restoreTitle)
    window.print()
    window.setTimeout(restoreTitle, 1500)
  }

  return <div className="modal-backdrop certificate-backdrop"><div className="modal-card certificate-modal"><button className="modal-close" onClick={onClose} aria-label="Close certificate preview"><X size={18} /></button><div className={`certificate-preview certificate-${course.accent}`}><div className="certificate-topline"><span>SECADEMY / COURSE RECORD</span><span>{course.certificateCode}</span></div><div className="certificate-inner"><div className="certificate-emblem"><SecademyLogo compact /><Award size={21} /></div><span className="eyebrow">CERTIFICATE OF COURSE COMPLETION</span><h2>{course.certificateName}</h2><p>{course.certificateSummary}</p><div className="certificate-course"><span>PROGRAM</span><strong>{course.title}</strong></div><div className="certificate-bottom"><div><span>ISSUED TO</span><strong>{userName}</strong></div><div><span>ISSUED BY</span><strong>Secademy</strong></div><div><span>RECORD TYPE</span><strong>Academy demo</strong></div></div></div></div><div className="certificate-copy"><div><span className="eyebrow">DEMO CERTIFICATE</span><h2>Preview the learner record.</h2><p>Click “Print / save,” then choose “Save as PDF” in the print dialog. The suggested filename is <strong>Secademy Certificate - {lastName}</strong>. This is an academy course-completion record only—not a license, permit, employment authorization, or government credential.</p></div><button className="button button-primary" onClick={printCertificate}><Download size={15} /> Print / save</button></div></div></div>
}

function PanelHeading({ eyebrow, title, action, onAction }: { eyebrow: string; title: string; action: string; onAction: () => void }) {
  return <div className="panel-heading"><div><span className="eyebrow">{eyebrow}</span><h3>{title}</h3></div><button className="text-button" onClick={onAction}>{action} <ArrowRight size={14} /></button></div>
}

function MetricCard({ label, value, delta, icon, tone }: { label: string; value: string; delta: string; icon: ReactNode; tone: string }) {
  return <div className={`metric-card metric-${tone}`}><div className="metric-top"><span>{label}</span><span className="metric-icon">{icon}</span></div><strong>{value}</strong><small>{delta}</small></div>
}

function Transaction({ name, course, amount, status, date }: { name: string; course: string; amount: string; status: string; date: string }) {
  return <div className="transaction-row"><div className="transaction-person"><span className="cohort-avatar blue-bg">{name.split(' ').map((part) => part[0]).join('')}</span><div><strong>{name}</strong><small>{course}</small></div></div><span>{date}</span><strong>{amount}</strong><span className={`pill ${status === 'Paid' ? 'pill-live' : status === 'Pending' ? 'pill-wait' : 'pill-neutral'}`}>{status}</span></div>
}

function SideNavItem({ icon, label, active, onClick }: { icon: ReactNode; label: string; active: boolean; onClick: () => void }) {
  return <button className={`side-nav-item ${active ? 'active' : ''}`} onClick={onClick}>{icon}<span>{label}</span>{active && <span className="nav-active-dot" />}</button>
}

function Toast({ message }: { message: string }) {
  return <div className="toast"><span className="toast-check"><Check size={14} /></span>{message}</div>
}

export default App
