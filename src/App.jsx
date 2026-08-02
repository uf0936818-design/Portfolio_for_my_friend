import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, BrainCircuit, CheckCircle2, ChevronRight, Clapperboard, Download, ExternalLink, Film, HeartPulse, Instagram, Mail, MapPin, Menu, PenTool, ScanFace, Send, Sparkles, Waves, X, Youtube } from 'lucide-react'
import { portfolio as data } from './data/portfolioData.js'

const icons = { Clapperboard, ScanFace, Waves, HeartPulse }
const reveal = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: .55 } } }

function SectionTitle({ eyebrow, title, copy }) {
  return <motion.div className="section-head" initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }} variants={reveal}>
    <span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}
  </motion.div>
}

function CvButton({ className = 'btn btn-gold' }) {
  if (data.person.cv) {
    return <a className={className} href={data.person.cv} download><Download size={16}/> Download CV</a>
  }

  return <button className={className} type="button" onClick={() => window.alert('The CV will be available here soon.')}><Download size={16}/> Download CV</button>
}

function Navbar() {
  const [open, setOpen] = useState(false)
  useEffect(() => { const close = e => e.key === 'Escape' && setOpen(false); window.addEventListener('keydown', close); return () => window.removeEventListener('keydown', close) }, [])
  return <header className="nav-wrap"><nav className="nav shell" aria-label="Primary navigation">
    <a href="#home" className="monogram" aria-label={`${data.person.name} home`}>{data.person.shortName}<span>.</span></a>
    <div className="nav-links">{data.nav.map(item => <a key={item.id} href={`#${item.id}`}>{item.label}</a>)}</div>
    <div className="nav-socials" aria-label="Kadhai Factory social channels"><a href={data.socialLinks.youtube} target="_blank" rel="noopener noreferrer" aria-label="Visit Kadhai Factory on YouTube"><Youtube size={17}/></a><a href={data.socialLinks.instagram} target="_blank" rel="noopener noreferrer" aria-label="Visit Kadhai Factory on Instagram"><Instagram size={17}/></a></div>
    <CvButton className="btn btn-small btn-gold nav-cv" />
    <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X/> : <Menu/>}</button>
    <AnimatePresence>{open && <motion.div id="mobile-menu" className="mobile-menu" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
      {data.nav.map(item => <a key={item.id} href={`#${item.id}`} onClick={() => setOpen(false)}>{item.label}<ChevronRight size={18}/></a>)}
      <div className="mobile-socials"><a href={data.socialLinks.youtube} target="_blank" rel="noopener noreferrer" aria-label="Visit Kadhai Factory on YouTube"><Youtube size={17}/> YouTube <ExternalLink size={14}/></a><a href={data.socialLinks.instagram} target="_blank" rel="noopener noreferrer" aria-label="Visit Kadhai Factory on Instagram"><Instagram size={17}/> Instagram <ExternalLink size={14}/></a></div>
      <CvButton />
    </motion.div>}</AnimatePresence>
  </nav></header>
}

function Hero() {
  const reduce = useReducedMotion()
  return <section id="home" className="hero"><div className="grain"/><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
    <div className="shell hero-grid"><motion.div className="hero-copy" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : .8 }}>
      <p className="hero-kicker"><span/> {data.person.location}</p>
      <h1><span>{data.person.name}</span><em>Frames stories.</em><br/>Shapes emotion.</h1>
      <p className="hero-role">{data.person.headline}</p><p className="hero-intro">{data.person.intro}</p>
      <div className="hero-actions"><a className="btn btn-gold" href="#projects">View My Work <ArrowDown size={17}/></a><CvButton className="btn btn-outline"/><a className="text-link" href="#contact">Contact Me <ArrowUpRight size={16}/></a></div>
      <div className="hero-social-actions"><a href={data.socialLinks.youtube} target="_blank" rel="noopener noreferrer" aria-label="Watch Kadhai Factory on YouTube"><Youtube size={17}/> Watch on YouTube</a><a href={data.socialLinks.instagram} target="_blank" rel="noopener noreferrer" aria-label="Follow Kadhai Factory on Instagram"><Instagram size={17}/> Follow on Instagram</a></div>
    </motion.div>
    <div className="hero-art" aria-hidden="true"><div className="frame frame-a"><span>01</span></div><div className="frame frame-b"><Film/></div><div className="frame frame-c"><span>STORY<br/>IMAGE<br/>EMOTION</span></div><div className="reel"><i/><i/><i/><i/><Film/></div></div>
    </div><a className="scroll-cue" href="#about"><span>Scroll to discover</span><ArrowDown size={15}/></a>
  </section>
}

function About() {
  return <section id="about" className="section about"><div className="shell"><SectionTitle eyebrow="01 / About" title="Story first. Always."/>
    <div className="about-grid"><motion.div className="portrait-placeholder" initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal} role="img" aria-label="Portrait placeholder for R. Rajenderan">
      {/* Replace this block with an img using /images/rajenderan-portrait.webp */}<div className="portrait-initials">RR</div><p>Portrait coming soon</p><span>Replace in src/App.jsx</span>
    </motion.div><motion.div className="about-copy" initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal}>
      <p className="lead">A filmmaker in the making, grounded in craft and fluent in technology.</p><p>{data.person.bio}</p>
      <div className="about-notes"><div><PenTool/><span>Creative lens</span><strong>Story, screenplay & visual planning</strong></div><div><BrainCircuit/><span>Technical lens</span><strong>Data science, AI & computer vision</strong></div></div>
    </motion.div></div>
  </div></section>
}

function Skills() {
  return <section id="skills" className="section skills"><div className="shell"><SectionTitle eyebrow="02 / Capabilities" title="From page to production." copy="A developing creative toolkit for helping stories move clearly from idea to screen."/>
    <div className="skill-groups">{data.filmSkills.map((g, i) => <motion.article key={g.group} className="skill-card" initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal}><span className="card-num">0{i+1}</span><h3>{g.group}</h3><ul>{g.items.map(s => <li key={s}><CheckCircle2 size={16}/>{s}</li>)}</ul></motion.article>)}</div>
    <div className="tech-panel"><div><span className="eyebrow">Technical toolkit</span><h3>Technology as a creative collaborator.</h3><p>Modern tools for experimentation, intelligent systems and useful digital experiences.</p></div><div className="tech-groups">{data.techSkills.map(g => <div key={g.group}><h4>{g.group}</h4><div className="tags">{g.items.map(x => <span key={x}>{x}</span>)}</div></div>)}</div></div>
  </div></section>
}

function Projects() {
  const [filter, setFilter] = useState('All')
  const shown = filter === 'All' ? data.projects : data.projects.filter(p => p.filter === filter)
  return <section id="projects" className="section projects"><div className="shell"><div className="project-heading"><SectionTitle eyebrow="03 / Selected Work" title="Stories & systems."/><div className="filters" role="group" aria-label="Filter projects">{['All','Filmmaking','AI and Data Science'].map(f => <button key={f} className={filter === f ? 'active' : ''} onClick={() => setFilter(f)}>{f}</button>)}</div></div>
    <motion.div className="project-grid" layout>{shown.map((p, i) => { const Icon = icons[p.icon]; return <motion.article layout key={p.title} className="project-card" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className={`project-visual visual-${i}`} role="img" aria-label={`${p.title} project image placeholder`}><span>PROJECT / 0{i+1}</span><Icon size={52}/><small>Replace with project image</small></div>
      <div className="project-body"><div className="project-meta"><span>{p.category}</span><span>0{i+1}</span></div><h3>{p.title}</h3><p>{p.description}</p><div className="tags">{p.tech.map(t => <span key={t}>{t}</span>)}</div><div className="project-actions"><button onClick={() => alert('Add the real project details link in src/data/portfolioData.js')}>View Details <ArrowUpRight size={16}/></button>{p.title === 'Original Short Films' && <a href={data.featuredMedia[0].url} target="_blank" rel="noopener noreferrer" aria-label="Watch the featured Kadhai Factory film">Watch Film <Film size={16}/></a>}</div></div>
    </motion.article>})}</motion.div>
  </div></section>
}

function FeaturedMedia() {
  const film = data.featuredMedia.find(item => item.type === 'video')
  const reels = data.featuredMedia.filter(item => item.type === 'reel')

  return <section id="featured-media" className="section featured-media"><div className="shell"><SectionTitle eyebrow="04 / Kadhai Factory" title="Featured Films & Reels" copy="Explore selected short films, cinematic projects and creative reels from Kadhai Factory."/>
    <div className="featured-layout"><motion.article className="featured-film" initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} variants={reveal}>
      <div className="video-wrap"><iframe src={film.embedUrl} title="Kadhai Factory featured film" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/></div>
      <div className="media-copy"><span className="platform-badge"><Youtube size={14}/> {film.platform}</span><h3>{film.title}</h3><p>{film.description}</p><a className="media-link" href={film.url} target="_blank" rel="noopener noreferrer" aria-label="Watch the Kadhai Factory featured film on YouTube">Watch on YouTube <ExternalLink size={16}/></a></div>
    </motion.article><div className="reel-grid">{reels.map(reel => <motion.a className="reel-card" href={reel.url} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${reel.title} on Instagram`} key={reel.id} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-40px' }} variants={reveal}>
      <div className="reel-visual"><span>REEL / 0{reel.id - 1}</span><Instagram size={44}/><i/><i/></div><div className="media-copy"><span className="platform-badge"><Instagram size={14}/> Instagram Reel</span><h3>{reel.title}</h3><p>{reel.description}</p><span className="media-link">Watch Reel <ExternalLink size={16}/></span></div>
    </motion.a>)}</div></div>
  </div></section>
}

function Experience() {
  return <section id="experience" className="section experience"><div className="shell"><SectionTitle eyebrow="04 / Creative Experience" title="Practising the whole process." copy="Hands-on areas developed through original creative work, academic projects and collaboration."/>
    <div className="experience-list">{data.experience.map((x, i) => <motion.div key={x} initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal}><span>{String(i+1).padStart(2,'0')}</span><h3>{x}</h3><Sparkles size={18}/></motion.div>)}</div>
  </div></section>
}

function Education() {
  return <section id="education" className="section education"><div className="shell"><SectionTitle eyebrow="05 / Foundation" title="Education & languages."/>
    <div className="edu-grid"><article className="edu-card"><span>Current education</span><h3>{data.education.degree}</h3><div><p>{data.education.institution}</p><p>{data.education.status}</p></div></article><article className="language-card"><span>Languages</span>{data.languages.map((l,i) => <div key={l}><strong>{l}</strong><span>0{i+1}</span></div>)}</article></div>
  </div></section>
}

function FollowKadhaiFactory() {
  return <section className="follow-section" aria-labelledby="follow-kadhai-title"><div className="shell follow-cta"><div><span className="eyebrow">Stay connected</span><h2 id="follow-kadhai-title">Follow Kadhai Factory</h2><p>Watch original films, creative reels and behind-the-scenes filmmaking content on YouTube and Instagram.</p></div><div><a className="btn btn-gold" href={data.socialLinks.youtube} target="_blank" rel="noopener noreferrer" aria-label="Visit Kadhai Factory on YouTube"><Youtube size={17}/> Visit YouTube Channel</a><a className="btn btn-outline" href={data.socialLinks.instagram} target="_blank" rel="noopener noreferrer" aria-label="Follow Kadhai Factory on Instagram"><Instagram size={17}/> Follow on Instagram</a></div></div></section>
}

function Contact() {
  const [status, setStatus] = useState('')
  const submit = e => { e.preventDefault(); const form = e.currentTarget; if (!form.checkValidity()) { setStatus('error'); form.reportValidity(); return } setStatus('success'); form.reset() }
  return <section id="contact" className="section contact"><div className="shell"><SectionTitle eyebrow="06 / Contact" title="Let’s make something worth watching." copy="Open to assistant direction opportunities, short-film collaborations and conversations with filmmaking teams."/>
    <div className="contact-grid"><div className="contact-details"><div><MapPin/><span>Based in</span><strong>{data.person.location}</strong></div><a href={data.socialLinks.instagram} target="_blank" rel="noopener noreferrer" aria-label="Visit Kadhai Factory on Instagram"><Instagram/><span>Instagram</span><strong>Kadhai Factory</strong></a><a href={data.socialLinks.youtube} target="_blank" rel="noopener noreferrer" aria-label="Visit Kadhai Factory on YouTube"><Youtube/><span>YouTube</span><strong>Kadhai Factory</strong></a>{data.person.email ? <a href={`mailto:${data.person.email}`}><Mail/><span>Email</span><strong>{data.person.email}</strong></a> : <div><Mail/><span>Email</span><strong>Add professional email</strong></div>}{data.person.phone && <a href={`tel:${data.person.phone}`}><span>Phone</span><strong>{data.person.phone}</strong></a>}</div>
      <form onSubmit={submit} noValidate><div className="form-row"><label>Name<input name="name" required minLength="2" placeholder="Your name"/></label><label>Email<input name="email" type="email" required placeholder="you@example.com"/></label></div><label>Subject<input name="subject" required minLength="3" placeholder="What would you like to discuss?"/></label><label>Message<textarea name="message" required minLength="10" rows="5" placeholder="Tell me about the opportunity or project..."/></label><button className="btn btn-gold" type="submit">Send Message <Send size={16}/></button>{status === 'success' && <p className="form-status success" role="status">Thanks — your message is ready. Connect Formspree or EmailJS to deliver it.</p>}{status === 'error' && <p className="form-status error" role="alert">Please complete all fields correctly.</p>}</form>
    </div></div></section>
}

function Footer() { return <footer><div className="shell footer-main"><div><a href="#home" className="monogram">{data.person.shortName}<span>.</span></a><h3>{data.person.name}</h3><p>{data.person.role}</p><p className="factory-line">Kadhai Factory — Stories brought to life through cinema.</p></div><div className="footer-links">{data.nav.map(item => <a key={item.id} href={`#${item.id}`}>{item.label}</a>)}</div><div><a className="social-link" href={data.socialLinks.youtube} target="_blank" rel="noopener noreferrer" aria-label="Visit Kadhai Factory on YouTube"><Youtube size={17}/> YouTube</a><a className="social-link" href={data.socialLinks.instagram} target="_blank" rel="noopener noreferrer" aria-label="Visit Kadhai Factory on Instagram"><Instagram size={17}/> Instagram</a></div></div><div className="shell footer-bottom"><p>© {new Date().getFullYear()} {data.person.name}</p><p>Designed and developed with creativity and technology.</p></div></footer> }

export default function App() { return <><Navbar/><main><Hero/><About/><Skills/><Projects/><FeaturedMedia/><Experience/><Education/><FollowKadhaiFactory/><Contact/></main><Footer/></> }
