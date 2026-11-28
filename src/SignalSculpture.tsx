import { useEffect, useRef } from 'react'

type Point = { x: number; y: number; z: number }
const TAU = Math.PI * 2
const STEPS = 180
const STRANDS = 22
const center = (t: number): Point => ({ x: (1.2 + .52 * Math.cos(3*t)) * Math.cos(2*t), y: (1.2 + .52 * Math.cos(3*t)) * Math.sin(2*t), z: .52 * Math.sin(3*t) })
const unit = (v: Point): Point => { const n = Math.hypot(v.x,v.y,v.z) || 1; return {x:v.x/n,y:v.y/n,z:v.z/n} }
const cross = (a: Point,b: Point): Point => ({x:a.y*b.z-a.z*b.y,y:a.z*b.x-a.x*b.z,z:a.x*b.y-a.y*b.x})

// A closed trefoil topology, wrapped in continuous filaments. Geometry is built once.
const geometry = Array.from({length: STRANDS}, (_, strand) => Array.from({length: STEPS+1}, (_, i) => {
  const t = i/STEPS*TAU, c = center(t), a = center(t-.001), b = center(t+.001)
  const tangent = unit({x:b.x-a.x,y:b.y-a.y,z:b.z-a.z})
  const normal = unit(cross(tangent,{x:0,y:0,z:1})), binormal = cross(tangent,normal)
  const phase = strand/STRANDS*TAU + t*2
  const r = .25 + .045*Math.cos(t*3)
  return {x:c.x+r*(normal.x*Math.cos(phase)+binormal.x*Math.sin(phase)), y:c.y+r*(normal.y*Math.cos(phase)+binormal.y*Math.sin(phase)), z:c.z+r*(normal.z*Math.cos(phase)+binormal.z*Math.sin(phase))}
}))

export default function SignalSculpture() {
  const scene = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const host = scene.current, el = canvas.current
    if (!host || !el) return
    const ctx = el.getContext('2d', {alpha:true})
    if (!ctx) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let width=0,height=0,frame=0,visible=false,elapsed=0,last=0
    let px=0,py=0,tx=0,ty=0
    const render = () => {
      if (!width || !height) return
      ctx.clearRect(0,0,width,height)
      const light = document.documentElement.dataset.theme === 'light'
      const size = Math.min(width,height), scale = size*.204
      const rx = .55 + Math.sin(elapsed*.19)*.13 + py*.24
      const ry = -.35 + Math.sin(elapsed*.23)*.48 + px*.38
      const rz = -.35 + elapsed*.10
      const cx=Math.cos(rx),sx=Math.sin(rx),cy=Math.cos(ry),sy=Math.sin(ry),cz=Math.cos(rz),sz=Math.sin(rz)
      const project = (p: Point): Point => {
        const x=p.x*cz-p.y*sz,y=p.x*sz+p.y*cz
        const yy=y*cx-p.z*sx,zz=y*sx+p.z*cx
        const xx=x*cy+zz*sy,z=-x*sy+zz*cy
        const perspective=6/(6-z)
        return {x:width*.5+xx*scale*perspective,y:height*.48+yy*scale*perspective,z}
      }
      const points=geometry.map(strand=>strand.map(project))
      const segments: {strand:number; start:number; end:number; depth:number}[]=[]
      for(let s=0;s<STRANDS;s++) for(let i=0;i<STEPS;i+=10){ const end=Math.min(STEPS,i+10); segments.push({strand:s,start:i,end,depth:(points[s][i].z+points[s][end].z)*.5}) }
      segments.sort((a,b)=>a.depth-b.depth)
      ctx.lineCap='round'; ctx.lineJoin='round'
      for(const seg of segments){
        const depth=Math.max(0,Math.min(1,(seg.depth+2)/4))
        const bright=seg.strand%7===0
        ctx.strokeStyle=light ? (bright ? `rgba(139,67,29,${.30+depth*.65})` : `rgba(160,94,52,${.24+depth*.58})`) : (bright ? `rgba(235,192,155,${.19+depth*.67})` : `rgba(195,143,107,${.11+depth*.51})`)
        ctx.lineWidth=(bright?1.45:.85)*(size/500+.35)*(.65+depth*.5)
        ctx.beginPath(); const pts=points[seg.strand];ctx.moveTo(pts[seg.start].x,pts[seg.start].y)
        for(let i=seg.start+1;i<=seg.end;i++)ctx.lineTo(pts[i].x,pts[i].y)
        ctx.stroke()
      }
      // Restrained data pulses follow the actual curves, not arbitrary floating particles.
      for(let k=0;k<5;k++){
        const s=(k*5)%STRANDS, index=Math.floor(((elapsed*.11+k*.21)%1)*STEPS), p=points[s][index]
        const opacity=.38+Math.max(0,Math.min(1,(p.z+2)/4))*.6
        ctx.fillStyle=light ? `rgba(105,47,22,${opacity})` : `rgba(255,223,190,${opacity})`;ctx.beginPath();ctx.arc(p.x,p.y,1.8,0,TAU);ctx.fill()
      }
    }
    const resize=()=>{const box=host.getBoundingClientRect();width=box.width;height=box.height;const dpr=Math.min(window.devicePixelRatio||1,1.75);el.width=Math.round(width*dpr);el.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);render()}
    const stop=()=>{cancelAnimationFrame(frame);frame=0;last=0}
    const tick=(time:number)=>{frame=0;if(!visible||document.hidden||motion.matches)return;const dt=last?Math.min((time-last)/1000,.05):0;last=time;elapsed+=dt;px+=(tx-px)*(1-Math.exp(-dt*5));py+=(ty-py)*(1-Math.exp(-dt*5));render();frame=requestAnimationFrame(tick)}
    const sync=()=>{stop();if(motion.matches){elapsed=0;px=py=0;render()}else if(visible&&!document.hidden){frame=requestAnimationFrame(tick)}}
    const move=(e:PointerEvent)=>{if(e.pointerType==='touch'||motion.matches)return;const rect=host.getBoundingClientRect();tx=Math.max(-1,Math.min(1,(e.clientX-rect.left)/rect.width*2-1));ty=Math.max(-1,Math.min(1,(e.clientY-rect.top)/rect.height*2-1))}
    const reset=()=>{tx=ty=0}
    const hero=host.closest('.hero')||host
    const ro=new ResizeObserver(resize);ro.observe(host)
    const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()});io.observe(host)
    hero.addEventListener('pointermove',move as EventListener,{passive:true});hero.addEventListener('pointerleave',reset)
    motion.addEventListener('change',sync);document.addEventListener('visibilitychange',sync)
    const themeObserver = new MutationObserver(render); themeObserver.observe(document.documentElement, {attributes:true,attributeFilter:['data-theme']})
    resize()
    return()=>{themeObserver.disconnect();stop();ro.disconnect();io.disconnect();hero.removeEventListener('pointermove',move as EventListener);hero.removeEventListener('pointerleave',reset);motion.removeEventListener('change',sync);document.removeEventListener('visibilitychange',sync)}
  },[])
  return <div className="signal-sculpture" ref={scene} aria-hidden="true"><canvas ref={canvas}/></div>
}
