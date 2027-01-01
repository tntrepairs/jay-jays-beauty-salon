'use client'
import {useState,useRef} from 'react'
import BlurText from './BlurText'
import ScrollReveal from './ScrollReveal'
import CountUp from './CountUp'
import {useReducedMotion} from 'motion/react'
const treatments=[
 ['Facial','Treatments',17,'A facial mask being brushed onto skin','Start with a free skin analysis. Your therapist will help you choose a facial for your skin type and the concerns you want to address.'],
 ['Nails','& Manicures',28,'Glossy blush manicure','Bring a favourite shade or a photo of the finish you have in mind. Talk through length, shape and colour with your nail technician.'],
 ['Body','Massage',38,'Relaxing back massage','Let your therapist know where you carry tension and how much pressure feels comfortable, from a light touch to a firmer massage.']
]
const tips=[['Before a facial','Bring a list of the products you use at home. Mention any recent treatments or sensitivity during your skin analysis.'],['Before a manicure','If you’re wearing gel or extensions, mention them when booking so the salon can allow time for removal.'],['Before a massage','Arrive ten minutes early to settle in. Tell your therapist about any areas you’d like them to focus on or avoid.']]
const faq=[['How do I book an appointment?','Choose Book now, then continue to the online calendar. Select your spa, treatment, therapist and time. You can also call the salon.'],['Which facial should I choose?','Facials begin with a free skin analysis. Your therapist can recommend a treatment based on your skin and your goals.'],['Where are the spas located?','Visit Remmogo Crossing Mall near Airport Junction in Gaborone or Toro Junction Mall in Francistown.'],['Can I change my booking?','Call the spa with your name and appointment details so the team can help you find another time.']]
const ig='https://www.instagram.com/msjaybeautycare/',fb='https://www.facebook.com/MsJayBeautyCare/'
function Arch({id,alt}){
 return <div className="arch"><img src={'/'+id+'.jpg'} alt={alt} fetchPriority={id===6?'high':'auto'}/>
 <svg aria-hidden="true" viewBox="0 0 450 630" fill="none" stroke="currentColor">
 <path className="draw" pathLength="1" d="M22 629H1V219A219 219 0 0 1 409 109"/>
 {[[87,46,1],[57,17,.65],[1,392,.9]].map(([x,y,s])=><path key={x} transform={`translate(${x} ${y}) scale(${s})`} fill="var(--paper)" d="M0-23C2-3 3-2 22 0C3 2 2 3 0 23C-2 3-3 2-22 0C-3-2-2-3 0-23Z"/>)}
 </svg></div>
}
function Logo(){return <a href="#home" className="logo"><img src="/logo.jpg" alt="Ms Jay Beauty Care"/></a>}
export default function Home(){
 const dialog=useRef(null),[menu,setMenu]=useState(false),[tip,setTip]=useState(0),[service,setService]=useState('')
 const reduced=useReducedMotion()
 function book(name=''){return <button className="pill" onClick={()=>{setService(name);setMenu(false);dialog.current.showModal()}}>Book now</button>}
 return <main id="home">
 <header><Logo/><nav className={menu?'open':''} onClick={()=>setMenu(false)}>{['Home','Services','About','Locations','Contact'].map(n=><a key={n} href={'#'+n.toLowerCase()}>{n}</a>)}</nav>{book()}<button className="menu" aria-label="Toggle navigation" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?'×':'☰'}</button></header>
 <section className="intro">
 <svg className="flourish" viewBox="0 0 450 360" aria-hidden="true"><path d="M-10 7C97-1-8 155 93 178S196 250 165 315S211 369 255 332S408 287 426 361"/></svg>
 <div className="hero wrap"><div className="copy"><h1>{['Advanced','Skincare &','Nail Care'].map((text,i)=><span className={i===2?'accent':''} key={text}>{reduced?text:<BlurText text={text} delay={65} distance={10} stepDuration={.26}/>}</span>)}</h1>
 <p>Beauty spas in Gaborone and Francistown, Botswana.</p>{book()}</div>
 <Arch id={6} alt="Woman with natural curls enjoying the sunlight"/></div></section>
 <section className="dark" id="services"><div className="stats">{[[2017,'Jay Jay’s opened'],[2023,'Ms Jay founded'],[2,'Spa locations']].map(([n,label])=><div key={n}>{reduced?n:<CountUp from={n>100?n-6:0} to={n} duration={1}/>}<small>{label}</small></div>)}</div>
 <div className="wrap feature"><div><small>Ms Jay Beauty Care</small><h2>Services</h2><p>Looking for a facial, a fresh manicure or a massage? Our spas offer skincare, nail care and body treatments in both Gaborone and Francistown.</p><p>Start with a free skin analysis before your facial, or bring a photo of the nail design you’d like to try.</p><a className="pill" href="#treatments">Explore services</a></div><Arch id={9} alt="Applying moisturiser to the cheek"/></div></section>
 <section id="treatments">{treatments.map(([a,b,id,alt,body],i)=><article key={a}><img src={'/'+id+'.jpg'} alt={alt} loading="lazy"/><div><small>0{i+1} / 03</small><h2>{a} <em>{b}</em></h2><p>{body}</p>{book(a+' '+b)}</div></article>)}</section>
 <section className="dark advice"><h2>Before Your Visit</h2><div className="tips" aria-live="polite">{[0,1].map(k=>{let [name,body]=tips[(tip+k)%3];return <div key={name}><h3>{name}</h3><p>{body}</p></div>})}</div><div className="arrows">{[-1,1].map(d=><button key={d} aria-label={d===1?'Next tip':'Previous tip'} onClick={()=>setTip((tip+3+d)%3)}>{d===1?'→':'←'}</button>)}</div></section>
 <section id="about" className="feature wrap"><div>{reduced?<h2>About Ms Jay</h2>:<ScrollReveal baseRotation={0} baseOpacity={.55} blurStrength={1}>About Ms Jay</ScrollReveal>}<p>Our story began in 2017 with Jay Jay’s Beauty Salon. In 2023, we became Ms Jay Beauty Care. Today we welcome clients at two spas in Botswana and make our own line of skincare products.</p><a className="pill" href={ig}>Visit Instagram</a></div><Arch id={27} alt="Hands receiving a massage"/></section>
 <section id="locations" aria-labelledby="spas">
 <h2 id="spas">Our <em>Spas</em></h2>
 {[['Gaborone','Remmogo Crossing Mall, Airport Junction'],['Francistown','Toro Junction Mall']].map(([city,mall])=>
 <a key={city} href={'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(mall+', '+city+', Botswana')} aria-label={'View '+mall+' in '+city+' on Google Maps'}>
 <h3>{city}</h3><span>{mall}</span><small>View map ↗</small></a>)}
 </section>
 <section className="faq"><h2>Have Questions?</h2>{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
 <section id="contact"><h2>Get In Touch</h2><div><a href="tel:+2673117677">Gaborone<small>+267 311 7677</small></a><a href={ig}>Instagram<small>@msjaybeautycare</small></a><a href={fb}>Facebook<small>Ms Jay Beauty Care</small></a></div>{book()}</section>
 <footer className="dark"><a href="#home">Ms Jay Beauty Care</a><a href="#services">Services</a><a href={ig}>Instagram</a><a href={fb}>Facebook</a></footer>
 <dialog ref={dialog} aria-labelledby="title" onClick={e=>{if(e.target===dialog.current)e.currentTarget.close()}}><div><button className="close" aria-label="Close" onClick={()=>dialog.current.close()}>×</button><h2 id="title">{service||'Book a Visit'}</h2><p>Choose Gaborone or Francistown on our booking page, then select your treatment and preferred time.</p><a className="pill" href="https://msjaybeautycare.co.bw/book-now/">Book online ↗</a><a className="call" href="tel:+2673117677">Call Gaborone · +267 311 7677</a></div></dialog>
 </main>
}
