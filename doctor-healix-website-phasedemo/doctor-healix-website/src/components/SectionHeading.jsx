export default function SectionHeading({eyebrow,title,description,center=false}) {
 return <div className={center?'text-center max-w-2xl mx-auto':'max-w-2xl'}>{eyebrow&&<span className="eyebrow">{eyebrow}</span>}<h2 className="section-title">{title}</h2>{description&&<p className="muted">{description}</p>}</div>
}
