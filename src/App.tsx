import SignalSculpture from './SignalSculpture'
import { createPortal } from 'react-dom'
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react'

const links = [
  { label: 'Work', href: '#work' },
  { label: 'Workbench', href: '#workbench' },
  { label: 'About', href: '#about' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Contact', href: '#contact' },
]

const profile = { github: 'https://github.com/Jagansakthivel', linkedin: 'https://www.linkedin.com/in/jagan-sakthivel-dev/', email: 'jagansakthi36@gmail.com', mailto: 'mailto:jagansakthi36@gmail.com', gmail: 'https://mail.google.com/mail/?view=cm&fs=1&to=jagansakthi36%40gmail.com' }

const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path}`

const Arrow = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3 13 13 3M5 3h8v8" />
  </svg>
)

const Github = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.1.68-.22.68-.48v-1.88c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0 1 12 6.82a9.6 9.6 0 0 1 2.5.34c1.92-1.3 2.76-1.02 2.76-1.02.54 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.86v2.76c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
  </svg>
)

function MagneticLink({
  href,
  children,
  className = '',
  newTab = false,
}: {
  href: string
  children: ReactNode
  className?: string
  newTab?: boolean
}) {
  const ref = useRef<HTMLAnchorElement>(null)

  const move = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!ref.current || window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return
    const rect = ref.current.getBoundingClientRect()
    const x = (event.clientX - rect.left - rect.width / 2) * 0.14
    const y = (event.clientY - rect.top - rect.height / 2) * 0.14
    ref.current.style.transform = `translate(${x}px, ${y}px)`
  }

  return (
    <a
      ref={ref}
      href={href}
      target={newTab ? '_blank' : undefined}
      rel={newTab ? 'noopener noreferrer' : undefined}
      className={`magnetic ${className}`}
      onMouseMove={move}
      onMouseLeave={() => {
        if (ref.current) ref.current.style.transform = ''
      }}
    >
      {children}
    </a>
  )
}

type ProjectVariant = 'swift' | 'stream' | 'local' | 'capacity'
type ScreenshotSelection = { src: string; alt: string }

function ProjectScreenshot({ className, src, alt, onOpen }: ScreenshotSelection & { className: string; onOpen: (image: ScreenshotSelection) => void }) {
  const windows: Record<string, { width: number; height: number; title: string }> = {
    'swift-primary': { width: 837, height: 961, title: 'SwiftDocs — All tools' },
    'swift-secondary': { width: 840, height: 596, title: 'SwiftDocs — Compress PDF' },
    'stream-primary': { width: 800, height: 402, title: 'FileStream — Device pairing' },
    'stream-secondary': { width: 800, height: 401, title: 'FileStream — Media library' },
    'local-primary': { width: 1571, height: 949, title: 'LocalDrop — Device pairing' },
    'capacity-primary': { width: 1054, height: 887, title: 'Capacity Connect — Skills' },
    'capacity-secondary': { width: 1333, height: 958, title: 'LearnMe — Home' },
  }
  const { width, height, title } = windows[className]
  return <button type="button" className={`screen-frame ${className}`} onClick={() => onOpen({ src, alt })} aria-label={`Enlarge ${title}: ${alt}`}>
    <span className="window-titlebar" aria-hidden="true">
      <span className="window-lights"><i /><i /><i /></span>
      <span className="window-title">{title}</span>
      <span className="window-expand"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3.5h4.5V8M16.5 3.5 11 9M8 16.5H3.5V12M3.5 16.5 9 11" /></svg></span>
    </span>
    <span className="window-content"><img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" /></span>
  </button>
}

function ScreenshotPreview({ variant, onOpen }: { variant: ProjectVariant; onOpen: (image: ScreenshotSelection) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const move = (event: MouseEvent<HTMLDivElement>) => {
    if (!ref.current || window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return
    const rect = ref.current.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - .5
    const y = (event.clientY - rect.top) / rect.height - .5
    ref.current.style.setProperty('--shift-x', `${x * 16}px`)
    ref.current.style.setProperty('--shift-y', `${y * 12}px`)
    ref.current.style.setProperty('--rotate-x', `${-y * 2.4}deg`)
    ref.current.style.setProperty('--rotate-y', `${x * 3.2}deg`)
  }

  if (variant === 'swift') {
    return <div className="screenshot-stage swift-stage" ref={ref} onMouseMove={move} onMouseLeave={() => {
      ref.current?.style.setProperty('--shift-x', '0px')
      ref.current?.style.setProperty('--shift-y', '0px')
      ref.current?.style.setProperty('--rotate-x', '0deg')
      ref.current?.style.setProperty('--rotate-y', '0deg')
    }}>
      <ProjectScreenshot className="swift-primary" src={publicAsset('projects/swiftdocs-tools.png')} alt="SwiftDocs tool directory showing its browser-local document utility suite" onOpen={onOpen} />
      <ProjectScreenshot className="swift-secondary" src={publicAsset('projects/swiftdocs-compressor.png')} alt="SwiftDocs PDF compressor interface" onOpen={onOpen} />
    </div>
  }

  if (variant === 'stream') {
    return <div className="screenshot-stage stream-stage" ref={ref} onMouseMove={move} onMouseLeave={() => {
      ref.current?.style.setProperty('--shift-x', '0px')
      ref.current?.style.setProperty('--shift-y', '0px')
      ref.current?.style.setProperty('--rotate-x', '0deg')
      ref.current?.style.setProperty('--rotate-y', '0deg')
    }}>
      <ProjectScreenshot className="stream-primary" src={publicAsset('projects/filestream-pairing-demo.webp')} alt="FileStream device pairing workspace with QR and PIN masked for demonstration" onOpen={onOpen} />
      <ProjectScreenshot className="stream-secondary" src={publicAsset('projects/filestream-library.webp')} alt="FileStream connected device media library and sharing controls" onOpen={onOpen} />
    </div>
  }

  if (variant === 'local') {
    return <div className="screenshot-stage local-stage" ref={ref} onMouseMove={move} onMouseLeave={() => {
      ref.current?.style.setProperty('--shift-x', '0px')
      ref.current?.style.setProperty('--shift-y', '0px')
      ref.current?.style.setProperty('--rotate-x', '0deg')
      ref.current?.style.setProperty('--rotate-y', '0deg')
    }}>
      <ProjectScreenshot className="local-primary" src={publicAsset('projects/localdrop-pairing-demo.png')} alt="LocalDrop device pairing interface using an expired demonstration code and inert QR payload" onOpen={onOpen} />
    </div>
  }

  return <div className="screenshot-stage capacity-stage" ref={ref} onMouseMove={move} onMouseLeave={() => {
    ref.current?.style.setProperty('--shift-x', '0px')
    ref.current?.style.setProperty('--shift-y', '0px')
    ref.current?.style.setProperty('--rotate-x', '0deg')
    ref.current?.style.setProperty('--rotate-y', '0deg')
  }}>
    <ProjectScreenshot className="capacity-primary" src={publicAsset('projects/capacity-profile.png')} alt="Capacity Connect competency profile and skill-gap analysis dashboard" onOpen={onOpen} />
    <ProjectScreenshot className="capacity-secondary" src={publicAsset('projects/learnme-home.png')} alt="LearnMe homepage with courses and learning pathways" onOpen={onOpen} />
  </div>
}

type ProjectProps = {
  title: string
  subtitle: string
  description: string
  stack: string[]
  variant: ProjectVariant
  liveUrl?: string
  sourceUrl?: string
  highlights: string[]
  caseStudy: { problem: string; approach: string; architecture: string }
}

function Project({ title, subtitle, description, stack, variant, liveUrl, sourceUrl, highlights, caseStudy }: ProjectProps) {
  const [expanded, setExpanded] = useState(false)
  const [fullscreen, setFullscreen] = useState<ScreenshotSelection | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const previousFocus = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!fullscreen) return
    previousFocus.current = document.activeElement as HTMLElement
    closeRef.current?.focus()
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setFullscreen(null)
      if (event.key === 'Tab') { event.preventDefault(); closeRef.current?.focus() }
    }
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('keydown', close)
      document.body.style.overflow = originalOverflow
      previousFocus.current?.focus()
    }
  }, [fullscreen])

  return (
    <article className={`project ${variant}`}>
      <header className="project-header">
      <div className="project-heading reveal">
        <span className="project-index">{variant === 'swift' ? 'Document utilities' : variant === 'stream' ? 'Media streaming & casting' : variant === 'local' ? 'Real-time networking' : 'Learning platform · Team project'}</span>
        <div><h3>{title}</h3><h4>{subtitle}</h4></div>
      </div>
      <div className="project-quick-links">{liveUrl && <a href={liveUrl} target="_blank" rel="noreferrer">Open demo <Arrow /></a>}{sourceUrl && <a href={sourceUrl} target="_blank" rel="noreferrer"><Github /> Repository <Arrow /></a>}</div>
      </header>
      <div className="project-visual reveal">
        <ScreenshotPreview variant={variant} onOpen={setFullscreen} />
      </div>
      <ul className="project-highlights">{highlights.map(item => <li key={item}>{item}</li>)}</ul>
      <div className="project-meta reveal">
        <p>{description}</p>
        <div className="stack">{stack.map(item => <span key={item}>{item}</span>)}</div>

      </div>
      <button className="case-toggle" onClick={() => setExpanded(!expanded)} aria-expanded={expanded} aria-controls={`notes-${variant}`}>
        <span>{expanded ? 'Close' : 'Read'} build notes</span><i>{expanded ? '−' : '+'}</i>
      </button>
      <div id={`notes-${variant}`} className={`case-study ${expanded ? 'open' : ''}`} aria-hidden={!expanded} inert={!expanded}>
        <div><h5>The problem</h5><p>{caseStudy.problem}</p></div>
        <div><h5>What I built</h5><p>{caseStudy.approach}</p></div>
        <div><h5>Underneath</h5><p>{caseStudy.architecture}</p></div>
      </div>
      {fullscreen && createPortal(<div className="preview-modal" role="dialog" aria-modal="true" aria-label={`${title} screenshot preview`} onMouseDown={() => setFullscreen(null)}>
        <button ref={closeRef} onClick={() => setFullscreen(null)} aria-label="Close preview">Close ×</button>
        <div className="modal-art" onMouseDown={event => event.stopPropagation()}><img className="modal-image" src={fullscreen.src} alt={fullscreen.alt} /></div>
      </div>, document.body)}
    </article>
  )
}

type Tool = {
  name: string
  slug?: string
  category: 'development' | 'design' | 'databases' | 'ai'
  description: string
  depth: 'front' | 'mid' | 'back'
  position: string
  color: string
  primary?: boolean
}

const tools: Tool[] = [
  { name: 'React', slug: 'react', category: 'development', description: 'Building interactive user interfaces.', depth: 'front', position: 'p1', color: '#61dafb', primary: true },
  { name: 'Figma', slug: 'figma', category: 'design', description: 'Designing interfaces and exploring product concepts.', depth: 'front', position: 'p2', color: '#f24e1e', primary: true },
  { name: 'Tailwind CSS', slug: 'tailwindcss', category: 'development', description: 'Creating responsive, consistent interfaces.', depth: 'front', position: 'p3', color: '#06b6d4', primary: true },
  { name: 'Google Antigravity', category: 'ai', description: 'AI-assisted software development.', depth: 'front', position: 'p4', color: '#8ab4f8', primary: true },
  { name: 'JavaScript', slug: 'javascript', category: 'development', description: 'Programming interactive behavior for the web.', depth: 'mid', position: 'p5', color: '#f7df1e' },
  { name: 'TypeScript', slug: 'typescript', category: 'development', description: 'Adding type safety to web applications.', depth: 'mid', position: 'p6', color: '#3178c6' },
  { name: 'Node.js', slug: 'nodedotjs', category: 'development', description: 'Building server-side JavaScript applications.', depth: 'mid', position: 'p7', color: '#5fa04e' },
  { name: 'GitHub', slug: 'github', category: 'development', description: 'Version control, collaboration and project hosting.', depth: 'mid', position: 'p8', color: '#e7e7e9' },
  { name: 'MongoDB', slug: 'mongodb', category: 'databases', description: 'Working with document-oriented databases.', depth: 'mid', position: 'p9', color: '#47a248' },
  { name: 'Express.js', slug: 'express', category: 'development', description: 'Creating web servers and REST APIs.', depth: 'back', position: 'p10', color: '#e7e7e9' },
  { name: 'MySQL', slug: 'mysql', category: 'databases', description: 'Working with relational data.', depth: 'back', position: 'p11', color: '#4479a1' },
  { name: 'Git', slug: 'git', category: 'development', description: 'Tracking and managing source changes.', depth: 'back', position: 'p12', color: '#f05032' },
  { name: 'VS Code', slug: 'visualstudiocode', category: 'development', description: 'My primary code editor.', depth: 'back', position: 'p13', color: '#24a4eb' },
  { name: 'Vite', slug: 'vite', category: 'development', description: 'Fast tooling for frontend projects.', depth: 'back', position: 'p14', color: '#646cff' },
  { name: 'Linux', slug: 'linux', category: 'development', description: 'My development environment and technical playground.', depth: 'mid', position: 'p15', color: '#fcc624' },
  { name: 'ChatGPT', slug: 'openai', category: 'ai', description: 'An assistant for research and development workflows.', depth: 'back', position: 'p16', color: '#e7e7e9' },
  { name: 'GitHub Copilot', slug: 'githubcopilot', category: 'ai', description: 'AI-assisted coding inside the editor.', depth: 'back', position: 'p17', color: '#e7e7e9' },
  { name: 'Gemini', slug: 'googlegemini', category: 'ai', description: 'An AI tool for exploration and problem solving.', depth: 'back', position: 'p18', color: '#8e75b2' },
  { name: 'Vercel', slug: 'vercel', category: 'development', description: 'Deploying and sharing web projects.', depth: 'back', position: 'p19', color: '#e7e7e9' },
]

const workflowStages = [
  { title: 'Explore & design', description: 'Ideas, research and interface design', tools: ['ChatGPT', 'Gemini', 'Figma'] },
  { title: 'Development environment', description: 'The workspace and coding assistants', tools: ['Linux', 'VS Code', 'Google Antigravity', 'GitHub Copilot'] },
  { title: 'Frontend', description: 'The user-facing experience', tools: ['JavaScript', 'TypeScript', 'React', 'Tailwind CSS', 'Vite'] },
  { title: 'Backend & data', description: 'APIs, application logic and persistence', tools: ['Node.js', 'Express.js', 'MongoDB', 'MySQL'] },
  { title: 'Version control & delivery', description: 'From source code to a live application', tools: ['Git', 'GitHub', 'Vercel'] },
]

function Workbench() {
  const [selected, setSelected] = useState('React')
  const [visible, setVisible] = useState(false)
  const sceneRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const element = sceneRef.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: '100px' })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  const currentTool = tools.find(tool => tool.name === selected)
  return (
    <section className="workbench section" id="workbench">
      <div className="workbench-heading"><h2>My digital<br /><em>workbench.</em></h2><p>From an idea to a live product.</p></div>
      <div className={`tool-scene workflow-scene ${visible ? 'running' : 'paused'}`} ref={sceneRef}>
        <ol className="workflow-stages">
          {workflowStages.map((stage, stageIndex) => (
            <li className="workflow-stage" key={stage.title}>
              <div className="workflow-stage-heading"><span className="workflow-stage-dot" aria-hidden="true" /><h3>{stage.title}</h3><p>{stage.description}</p></div>
              <div className="workflow-nodes">
                {stage.tools.map((name, index) => {
                  const tool = tools.find(item => item.name === name)!
                  return <button key={name}
                    className={`tool-object tool-${tool.slug || 'antigravity'} ${selected === name ? 'selected' : ''}`}
                    style={{ '--brand': tool.color, '--float-delay': `${-(stageIndex * 1.1 + index * .8)}s` } as CSSProperties}
                    onMouseEnter={() => setSelected(name)} onFocus={() => setSelected(name)} onClick={() => setSelected(name)}
                    aria-label={`${name}: ${tool.description}`} aria-pressed={selected === name}>
                    <span className="tool-body"><img src={tool.slug ? publicAsset(`logos/${tool.slug}.svg`) : 'https://antigravity.google/assets/image/brand/antigravity-icon__full-color.png'} alt="" loading="lazy" /></span>
                    <span className="tool-label"><b>{name}</b></span>
                  </button>
                })}
              </div>
            </li>
          ))}
        </ol>
        <div className="scene-caption" aria-live="polite"><b>{selected}</b><p>{currentTool?.description}</p></div>
      </div>
    </section>
  )
}

type KernelNode = {
  id: string
  name: string
  logo: string
  color: string
  kind: 'distribution' | 'desktop'
  x: number
  y: number
  mobileX: number
  mobileY: number
  size: number
  mobileSize: number
  depth: number
  phase: number
  duration: number
}

const kernelNodes: KernelNode[] = [
  { id: 'ubuntu', name: 'Ubuntu', logo: 'ubuntu.svg', color: '#e95420', kind: 'distribution', x: 135, y: 300, mobileX: 105, mobileY: 125, size: 112, mobileSize: 76, depth: 1, phase: .2, duration: 10.8 },
  { id: 'zorin', name: 'Zorin OS', logo: 'zorin.svg', color: '#15a6f0', kind: 'distribution', x: 330, y: 175, mobileX: 292, mobileY: 240, size: 80, mobileSize: 62, depth: .65, phase: 1.3, duration: 12 },
  { id: 'fedora', name: 'Fedora', logo: 'fedora.svg', color: '#51a2da', kind: 'distribution', x: 510, y: 350, mobileX: 115, mobileY: 365, size: 124, mobileSize: 84, depth: 1.1, phase: 2.2, duration: 11.4 },
  { id: 'popos', name: 'Pop!_OS', logo: 'popos.svg', color: '#48b9c7', kind: 'distribution', x: 720, y: 170, mobileX: 295, mobileY: 490, size: 88, mobileSize: 66, depth: .7, phase: 3.5, duration: 12.6 },
  { id: 'cachyos', name: 'CachyOS', logo: 'cachyos.svg', color: '#00a4cc', kind: 'distribution', x: 855, y: 385, mobileX: 110, mobileY: 620, size: 116, mobileSize: 80, depth: 1, phase: 4.2, duration: 10.2 },
  { id: 'opensuse', name: 'openSUSE', logo: 'opensuse.svg', color: '#73ba25', kind: 'distribution', x: 1070, y: 245, mobileX: 290, mobileY: 745, size: 86, mobileSize: 66, depth: .62, phase: 5.1, duration: 11.8 },
  { id: 'gnome', name: 'GNOME', logo: 'gnome.svg', color: '#4a86cf', kind: 'desktop', x: 355, y: 665, mobileX: 105, mobileY: 900, size: 56, mobileSize: 48, depth: .35, phase: 2.7, duration: 9.8 },
  { id: 'kde', name: 'KDE Plasma', logo: 'kde.svg', color: '#1d99f3', kind: 'desktop', x: 630, y: 645, mobileX: 285, mobileY: 955, size: 54, mobileSize: 46, depth: .4, phase: 4.8, duration: 10.5 },
  { id: 'cosmic', name: 'COSMIC', logo: 'cosmic.svg', color: '#f6a83b', kind: 'desktop', x: 915, y: 675, mobileX: 218, mobileY: 1080, size: 74, mobileSize: 58, depth: .3, phase: 5.8, duration: 11.2 },
]

const kernelEdges: Array<[string, string]> = [
  ['ubuntu', 'zorin'],
  ['zorin', 'fedora'],
  ['fedora', 'popos'],
  ['fedora', 'cachyos'],
  ['cachyos', 'opensuse'],
  ['fedora', 'gnome'],
  ['gnome', 'kde'],
  ['kde', 'cosmic'],
]

function branchPath(a: { x: number; y: number }, b: { x: number; y: number }, index: number, mobile: boolean) {
  if (mobile) {
    const bend = index % 2 ? -55 : 55
    const delta = b.y - a.y
    return `M ${a.x} ${a.y} C ${a.x + bend} ${a.y + delta * .3}, ${b.x - bend} ${b.y - delta * .3}, ${b.x} ${b.y}`
  }
  const delta = b.x - a.x
  const lift = index % 2 ? -62 : 62
  return `M ${a.x} ${a.y} C ${a.x + delta * .36} ${a.y + lift}, ${b.x - delta * .3} ${b.y - lift}, ${b.x} ${b.y}`
}

function KernelDiaries() {
  const [active, setActive] = useState<string | null>(null)
  const [mobile, setMobile] = useState(() => window.innerWidth < 700)
  const [visible, setVisible] = useState(false)
  const sceneRef = useRef<SVGSVGElement>(null)
  const pointer = useRef({ x: 0, y: 0 })
  const pointerTarget = useRef({ x: 0, y: 0 })
  const pointerVelocity = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const resize = () => setMobile(window.innerWidth < 700)
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])

  useEffect(() => {
    const scene = sceneRef.current
    if (!scene) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: '120px' })
    observer.observe(scene)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const scene = sceneRef.current
    if (!scene) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0
    const positions: Record<string, { x: number; y: number }> = {}

    const draw = (time: number) => {
      pointerVelocity.current.x = (pointerVelocity.current.x + (pointerTarget.current.x - pointer.current.x) * .06) * .81
      pointerVelocity.current.y = (pointerVelocity.current.y + (pointerTarget.current.y - pointer.current.y) * .06) * .81
      pointer.current.x += pointerVelocity.current.x
      pointer.current.y += pointerVelocity.current.y
      kernelNodes.forEach(node => {
        const baseX = mobile ? node.mobileX : node.x
        const baseY = mobile ? node.mobileY : node.y
        const motion = reduced ? 0 : Math.sin(time / (node.duration * 160) + node.phase)
        const x = baseX + motion * 2.2 + pointer.current.x * node.depth * (mobile ? 3 : 11)
        const y = baseY + motion * (mobile ? 4 : 7) + pointer.current.y * node.depth * (mobile ? 2 : 7)
        positions[node.id] = { x, y }
        scene.querySelector<SVGGElement>(`[data-kernel-node="${node.id}"]`)?.setAttribute('transform', `translate(${x} ${y})`)
      })
      kernelEdges.forEach(([from, to], index) => {
        const d = branchPath(positions[from], positions[to], index, mobile)
        scene.querySelectorAll<SVGPathElement>(`[data-kernel-edge="${index}"]`).forEach(path => path.setAttribute('d', d))
      })
      if (!reduced && visible) frame = requestAnimationFrame(draw)
    }

    draw(0)
    return () => cancelAnimationFrame(frame)
  }, [mobile, visible])

  const related = new Set(active ? [active, ...kernelEdges.filter(edge => edge.includes(active)).flat()] : [])

  const activeColor = kernelNodes.find(node => node.id === active)?.color ?? '#77777c'

  return <main className="kernel-page" style={{ '--active-color': activeColor } as CSSProperties}>
    <a href={import.meta.env.BASE_URL} className="kernel-back">← Back to portfolio</a><ThemeToggle className="kernel-theme" />
    <header className="kernel-title">
      <h1>Kernel<br /><em>Diaries.</em></h1>
      <p>Different distros. Same curiosity.</p>
    </header>
    <section className={`kernel-installation ${visible ? 'tree-visible' : ''}`}>
      <svg
        ref={sceneRef}
        className="kernel-tree"
        viewBox={mobile ? '0 0 420 1160' : '0 0 1200 800'}
        role="group"
        aria-label="Personal Linux exploration map of distributions and desktop environments"
        onPointerMove={event => {
          const rect = event.currentTarget.getBoundingClientRect()
          pointerTarget.current = {
            x: (event.clientX - rect.left) / rect.width - .5,
            y: (event.clientY - rect.top) / rect.height - .5,
          }
        }}
        onPointerLeave={() => {
          pointerTarget.current = { x: 0, y: 0 }
          setActive(null)
        }}
      >
        <g className="kernel-paths" aria-hidden="true">
          {kernelEdges.map(([from, to], index) => {
            const highlighted = !!active && (from === active || to === active)
            return <g key={`${from}-${to}`} className={`kernel-edge ${highlighted ? 'active' : ''} ${active && !highlighted ? 'dim' : ''}`}>
              <path data-kernel-edge={index} className="branch-base" />
              <path data-kernel-edge={index} className="branch-signal" />
            </g>
          })}
        </g>
        {kernelNodes.map((node, index) => {
          const size = mobile ? node.mobileSize : node.size
          const isCosmic = node.id === 'cosmic'
          const width = isCosmic ? size * 2.4 : size
          const height = isCosmic ? size * .72 : size
          const dimmed = !!active && !related.has(node.id)
          return <g
            key={node.id}
            data-kernel-node={node.id}
            role="button"
            tabIndex={0}
            aria-label={node.name}
            onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setActive(current => current === node.id ? null : node.id) } }}
            className={`kernel-node ${node.kind} ${active === node.id ? 'active' : ''} ${dimmed ? 'dim' : ''}`}
            style={{ '--node-color': node.color, '--reveal-delay': `${index * 90}ms` } as CSSProperties}
            onPointerEnter={() => setActive(node.id)}
            onFocus={() => setActive(node.id)}
            onBlur={() => setActive(null)}
            onClick={() => setActive(current => current === node.id ? null : node.id)}
          >
            <circle className="node-light" r={Math.max(width, height) * .72} />
            <rect className="node-hit" x={-Math.max(width, 58) / 2} y={-Math.max(height, 58) / 2} width={Math.max(width, 58)} height={Math.max(height, 58)} />
            <image className="node-art" href={publicAsset(`kernel/${node.logo}`)} x={-width / 2} y={-height / 2} width={width} height={height} />
            <text className="node-name" y={height / 2 + 29} textAnchor="middle">{node.name}</text>
          </g>
        })}
      </svg>
    </section>
    <footer className="kernel-closing">I switch distributions because curiosity never settles.</footer>
  </main>
}

function FerrariEditorial() {
  const ref = useRef<HTMLDivElement>(null)
  const move = (event: MouseEvent<HTMLDivElement>) => {
    if (!ref.current || window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return
    const rect = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--light-x', `${((event.clientX - rect.left) / rect.width) * 100}%`)
  }
  useEffect(() => {
    const section = ref.current
    if (!section) return
    let listening = false
    let frame = 0
    const update = () => {
      frame = 0
      const rect = section.getBoundingClientRect()
      const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)))
      section.style.setProperty('--airflow', `${-progress * 190}px`)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !listening) {
        listening = true
        window.addEventListener('scroll', onScroll, { passive: true })
        update()
      } else if (!entry.isIntersecting && listening) {
        listening = false
        window.removeEventListener('scroll', onScroll)
      }
    })
    observer.observe(section)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])
  return <section className="ferrari-editorial" id="ferrari" onMouseMove={move} ref={ref}>
    <div className="ferrari-copy">
      <p>Beyond the code</p>
      <h2>Sunday afternoons<br />belong to <em>red.</em></h2>
      <p className="ferrari-body">Formula 1 gives me the same things I enjoy in engineering: detail, constraint, iteration, and the endless search for a cleaner lap.</p>
      <small>A personal appreciation. Not affiliated with Ferrari or Formula 1.</small>
    </div>
    <div className="ferrari-mark" aria-label="Ferrari enthusiast composition">
      <div className="shield"><img src={publicAsset('brands/ferrari.svg')} alt="Ferrari emblem" /></div>
      <span>Scuderia Ferrari</span>
    </div>
    <svg className="aero-lines" viewBox="0 0 900 240" aria-hidden="true">
      <path d="M-20 154 C160 62 325 205 516 118 S760 74 930 18" />
      <path d="M-30 198 C185 105 360 232 555 157 S770 121 940 72" />
    </svg>
  </section>
}

function CommandPalette({ close, returnFocus }: { close: () => void; returnFocus: HTMLElement | null }) {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const commands = [
    ...links.map(link => ({ ...link, group: 'Navigate' })),
    { label: 'Kernel Diaries', href: `${import.meta.env.BASE_URL}kernel-diaries`, group: 'Explore' },
    { label: 'GitHub', href: profile.github, group: 'Connect' },
    { label: 'LinkedIn', href: profile.linkedin, group: 'Connect' },
    { label: 'Résumé', href: publicAsset('resume.html'), group: 'Connect' },
    { label: 'Email (Gmail)', href: profile.gmail, group: 'Connect' },
    { label: 'Email (mail app)', href: profile.mailto, group: 'Connect' },
    { label: 'Get in touch', href: '#contact', group: 'Connect' },
  ]
  const filtered = commands.filter(command => command.label.toLowerCase().includes(query.trim().toLowerCase()))

  useEffect(() => {
    const original = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = original
      returnFocus?.focus()
    }
  }, [returnFocus])

  useEffect(() => setSelected(0), [query])

  const run = (href: string) => {
    if (href.startsWith('#')) {
      document.getElementById(href.slice(1))?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
      window.history.replaceState(null, '', href)
      close()
      return
    }
    if (href.startsWith('http')) window.open(href, '_blank', 'noopener,noreferrer')
    else window.location.assign(href)
    close()
  }

  return (
    <div className="palette-backdrop" onMouseDown={close} role="presentation">
      <div className="palette" onKeyDown={event => { if (event.key === 'Tab') { event.preventDefault(); event.currentTarget.querySelector('input')?.focus() } }} onMouseDown={e => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Command palette">
        <div className="palette-input"><span>⌘</span><input
          autoFocus
          value={query}
          onChange={event => setQuery(event.target.value)}
          onKeyDown={event => {
            if (event.key === 'ArrowDown') {
              event.preventDefault()
              setSelected(index => Math.max(0, Math.min(index + 1, filtered.length - 1)))
            } else if (event.key === 'ArrowUp') {
              event.preventDefault()
              setSelected(index => Math.max(index - 1, 0))
            } else if (event.key === 'Enter' && filtered[selected]) {
              event.preventDefault()
              run(filtered[selected].href)
            }
          }}
          placeholder="Search pages and actions"
          role="combobox" aria-expanded="true" aria-autocomplete="list" aria-label="Search commands"
          aria-controls="command-results"
          aria-activedescendant={filtered[selected] ? `command-${selected}` : undefined}
        /><kbd>ESC</kbd></div>
        <div className="command-results" id="command-results" role="listbox">
          {filtered.map((command, index) => <button
            id={`command-${index}`}
            role="option" tabIndex={-1}
            aria-selected={selected === index}
            className={selected === index ? 'selected' : ''}
            onMouseEnter={() => setSelected(index)}
            onClick={() => run(command.href)}
            key={`${command.group}-${command.label}`}
          ><span>{command.label}</span><small>{command.group}</small><kbd>↵</kbd></button>)}
          {!filtered.length && <p className="command-empty">No matching command.</p>}
        </div>
      </div>
    </div>
  )
}

function ThemeToggle({ className = '' }: { className?: string }) {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')
  useEffect(() => {
    const root = document.documentElement
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const sync = () => {
      let saved: string | null = null
      try { saved = localStorage.getItem('portfolio-theme') } catch {}
      const next = saved === 'light' || saved === 'dark' ? saved : media.matches ? 'dark' : 'light'
      root.dataset.theme = next
      setTheme(next)
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#141413' : '#f7f5f0')
    }
    sync()
    media.addEventListener('change', sync)
    window.addEventListener('storage', sync)
    return () => { media.removeEventListener('change', sync); window.removeEventListener('storage', sync) }
  }, [])
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try { localStorage.setItem('portfolio-theme', next) } catch {}
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#141413' : '#f7f5f0')
    setTheme(next)
  }
  const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
  return <button type="button" className={`theme-toggle ${className}`} onClick={toggle} aria-label={label} title={label}>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {theme === 'dark' ? <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></> : <path d="M20.6 15.2A9 9 0 0 1 8.8 3.4 9 9 0 1 0 20.6 15.2Z"/>}
    </svg>
  </button>
}

function Portfolio() {
  const [palette, setPalette] = useState(false)
  const [menu, setMenu] = useState(false)
  const [activeSection, setActiveSection] = useState('top')
  const paletteReturnFocus = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const hashTimer = window.location.hash
      ? window.setTimeout(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView(), 120)
      : undefined

    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPalette(value => {
          if (!value) paletteReturnFocus.current = document.activeElement as HTMLElement
          return !value
        })
      }
      if (event.key === 'Escape') { setPalette(false); setMenu(false) }
    }
    document.addEventListener('keydown', onKey)

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('is-visible')
      })
    }, { threshold: 0.12 })
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActiveSection(entry.target.id)
      })
    }, { rootMargin: '-35% 0px -55% 0px' })
    document.querySelectorAll('main section[id]').forEach(section => {
      if (links.some(link => link.href === `#${section.id}`) || section.id === 'top') sectionObserver.observe(section)
    })

    return () => {
      document.removeEventListener('keydown', onKey)
      if (hashTimer) window.clearTimeout(hashTimer)
      observer.disconnect()
      sectionObserver.disconnect()
    }
  }, [])

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="nav">
        <a className="monogram" href="#top" aria-label="Jagan Sakthivel, home"><span>J</span><span>S</span></a>
        <nav className={menu ? 'open' : ''} id="primary-navigation" aria-label="Primary navigation">
          {links.map(link => <a className={activeSection === link.href.slice(1) ? 'active' : ''} aria-current={activeSection === link.href.slice(1) ? 'location' : undefined} href={link.href} onClick={() => setMenu(false)} key={link.label}>{link.label}</a>)}
        </nav>
        <div className="nav-controls"><ThemeToggle /><button className="command-trigger" onClick={event => {
          paletteReturnFocus.current = event.currentTarget
          setPalette(true)
        }} aria-label="Open command palette" title="Search (Ctrl K)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></svg><span className="command-text">Search</span></button>
        <button className="menu-trigger" onClick={() => setMenu(!menu)} aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-controls="primary-navigation" aria-expanded={menu}><i /><i /></button></div>
      </header>

      <main id="main-content">
        <section className="hero" id="top">
          <div className="hero-copy">
            <p className="hero-intro">CCE student · Full-stack development · Chennai, India</p>
            <h1><span>JAGAN</span><span>SAKTHIVEL<i>.</i></span></h1>
            <div className="hero-statement">
              <h2>I build useful software.<br />From interfaces to the systems beneath them.</h2>
              <p>I’m developing full-stack applications with React, TypeScript, APIs and browser networking, with a focus on practical tools and thoughtful interfaces.</p>
            </div>
            <div className="hero-actions">
              <MagneticLink href="#work" className="button primary">Explore my work <Arrow /></MagneticLink>
              <MagneticLink href={publicAsset('resume.html')} className="button secondary">View résumé <Arrow /></MagneticLink>
            </div>
            <p className="availability"><span className="status-dot" /> Open to software engineering internships</p>
            <div className="hero-socials"><a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={profile.gmail} target="_blank" rel="noopener noreferrer">Email ↗</a></div>
          </div>
          <SignalSculpture />
        </section>

        <section className="work section" id="work">
          <div className="section-intro"><h2>Selected<br /><em>projects.</em></h2><p>Live demos, source code, and engineering decisions behind four projects.</p></div>
          <Project title="SwiftDocs" subtitle="Your documents. Your device. Your privacy." description="A privacy-first document toolkit with intelligent drag-and-drop file routing." stack={['React', 'TypeScript', 'pdf-lib', 'PDF.js', 'PWA']} highlights={['15 PDF, document and image utilities', '100% local processing — no file uploads', 'PDF signing, AES protection and metadata scrubbing', 'Installable PWA with offline support']} variant="swift" liveUrl="https://swiftdocs-app.vercel.app/" sourceUrl="https://github.com/Jagansakthivel/swiftdocs" caseStudy={{ problem: 'Everyday document tasks often require uploading private files to a remote service or jumping between disconnected tools.', approach: 'SwiftDocs keeps processing in the browser and gathers the core PDF, document, and image workflows into one consistent tool directory.', architecture: 'An offline-first PWA built around browser file APIs and independent processing workflows. Local processing avoids a document-upload backend; each utility handles its own inputs and outputs.' }} />
          <Project title="FileStream" subtitle="Local media. Direct connection." description="A private browser-to-browser media library, progressive video player and cross-device casting workspace." stack={['React', 'TypeScript', 'WebRTC', 'Media Source Extensions', 'Cloudflare Workers']} highlights={['Direct photo and video streaming without cloud media uploads', 'QR and PIN pairing with host approval', 'Progressive MP4 playback and remote seeking', 'Cross-device casting and playback controls']} variant="stream" liveUrl="https://filestream-app.vercel.app/" sourceUrl="https://github.com/Jagansakthivel/filestream" caseStudy={{ problem: 'Watching media stored on another device often means copying the entire file or uploading it first.', approach: 'FileStream lets paired browsers share media libraries, open remote photos and progressively stream compatible videos, with playback handoff and remote controls.', architecture: 'WebRTC data channels transport media directly when peer connectivity is available. Cloudflare Workers and Durable Objects coordinate pairing and signaling. Media Source Extensions support progressive MP4 playback and seeking. The pairing screenshot contains masked demonstration credentials.' }} />
          <Project title="LocalDrop" subtitle="From here. To there." description="AirDrop-style browser sharing with transfer approval, live speed and progress tracking." stack={['React', 'TypeScript', 'WebRTC', 'Cloudflare Workers', 'Durable Objects']} highlights={['Direct WebRTC transfer with QR or PIN pairing', 'Files, folders, live clipboard and voice notes', 'SHA-256 verification and native Save As', 'Edge signaling with WebSocket Hibernation']} variant="local" liveUrl="https://localdrop-app.vercel.app/" sourceUrl="https://github.com/Jagansakthivel/localdrop" caseStudy={{ problem: 'Sharing a file or a piece of text between nearby devices should not require a complicated setup.', approach: 'LocalDrop pairs nearby devices using a four-digit PIN or QR code. I iterated on connection latency and transfer feedback, moving signaling from a cold-start-prone server to Cloudflare Workers and Durable Objects.', architecture: 'WebRTC data channels carry files directly between peers when a connection is established. Cloudflare Workers and a Durable Object coordinate signaling over WebSockets; receiver-confirmed bytes drive progress. The screenshot uses an inert demonstration session.' }} />
          <Project title="Capacity Connect / LearnMe" subtitle="From potential to proficiency." description="A learning platform that maps competencies, identifies skill gaps and connects them to practical learning paths." stack={['React', 'Express', 'MongoDB']} highlights={['Competency profiling', 'Skill-gap analysis', 'Learning pathways', 'Assessments and certifications']} variant="capacity" liveUrl="https://cc-project-lyart.vercel.app/" sourceUrl="https://github.com/Jagan090/CC_PROJECT" caseStudy={{ problem: 'Learners need a clear view of current capability, gaps, and the practical next steps for improvement.', approach: 'Our Smart India Hackathon project connects competency profiling with targeted learning resources, assessments, and visible progression. The interface brings skill gaps and learning pathways together.', architecture: 'A React client connected to an Express application layer and MongoDB-backed data model.' }} />
        </section>


        <Workbench />

        <section className="about section" id="about">
          <div className="about-grid">
            <div className="about-copy">
              <p className="lead">I like knowing what happens <em>beneath the interface.</em></p>
              <div className="about-body"><p>I’m Jagan, a Computer and Communication Engineering student in Chennai. I build software, experiment with Linux, explore networking, and spend time understanding why systems behave the way they do.</p><p>I’m developing my full-stack skills through independent projects and practical learning. I’m early in that journey—and serious about doing the work properly.</p></div>
              <div className="education-note"><p>Studying</p><h3>B.E. Computer and Communication Engineering</h3><p>Rajalakshmi Institute of Technology, Chennai<br />2024–2028 · Expected graduation</p></div>
            </div>
            <aside className="about-aside"><strong>Curious<br />on purpose.</strong><p>Linux distributions, networking, product interfaces, and whatever makes me ask: “how does that work?”</p></aside>
          </div>
        </section>

        <section className="credentials section" id="credentials">
          <div className="section-intro"><h2>Courses &<br /><em>certifications.</em></h2><p>Coursework and skill assessments that complement my hands-on projects.</p></div>
          <div className="credential-list">
            {[
              ['01', 'Meta · Coursera', 'Introduction to Front-End Development'],
              ['02', 'Meta · Coursera', 'Programming with JavaScript'],
              ['03', 'Meta · Coursera', 'Version Control'],
              ['04', 'HackerRank', 'JavaScript (Intermediate)'],
            ].map(([number, issuer, title]) => <article key={number} className="credential-row"><div><h3>{title}</h3><p>{issuer}</p></div></article>)}
          </div>
        </section>

        <section className="now section">
          <h2>Right now.</h2>
          <div className="now-lines">
            <p><span>Building</span> frontend systems, APIs, and database-backed applications through my own projects.</p>
            <p><span>Exploring</span> Linux, networking, direct file transfer, and the layers beneath an interface.</p>
            <p><span>Looking for</span> an internship where I can learn from a strong engineering team and contribute useful work.</p>
          </div>
        </section>

        <FerrariEditorial />

        <section className="kernel-teaser" id="kernel">
          <div><p>Kernel Diaries</p><h2>Nine systems.<br />Nine ways to think<br />about a desktop.</h2></div>
          <p>I keep trying Linux distributions because each one makes different choices about work, control, and attention.</p>
          <a href={`${import.meta.env.BASE_URL}kernel-diaries`}>Open the exploration archive <Arrow /></a>
        </section>

        <section className="film-note">
          <p>And when I’m not changing a desktop or watching a race—</p>
          <h2>I’m probably watching a Nolan film<br />and thinking about <em>time.</em></h2>
        </section>

        <section className="contact section" id="contact">
          <div className="contact-meta"><p>Open to internships, collaborations,<br />and interesting engineering problems.</p></div>
          <h2><span>LET’S BUILD</span><span>SOMETHING</span><span>THAT MATTERS<i>.</i></span></h2>
          <div className="contact-row">
            <div className="email-contact"><MagneticLink href={profile.gmail} newTab className="contact-primary">Email me <Arrow /></MagneticLink><a className="email-address" href={profile.mailto} title="Open in your email app">{profile.email}</a></div>
            <div className="social-links"><a href={profile.github} target="_blank" rel="noreferrer">GitHub  ↗</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn  ↗</a><a href={profile.mailto}>Mail app ↗</a><a href={publicAsset('resume.html')}>Résumé  ↗</a></div>
          </div>
          <footer><a className="monogram" href="#top"><span>J</span><span>S</span></a><p>© {new Date().getFullYear()} Jagan Sakthivel</p><a href="#top">Back to top ↑</a></footer>
        </section>
      </main>
      {palette && <CommandPalette close={() => setPalette(false)} returnFocus={paletteReturnFocus.current} />}
    </div>
  )
}

export default function App() {
  return window.location.pathname.endsWith('/kernel-diaries') ? <KernelDiaries /> : <Portfolio />
}
