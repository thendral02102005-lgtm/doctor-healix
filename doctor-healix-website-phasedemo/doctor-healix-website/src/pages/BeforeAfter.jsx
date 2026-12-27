import { useMemo, useState } from 'react'
import { galleryCategories, galleryItems } from '../data/gallery'
import SectionHeading from '../components/SectionHeading'

function Comparison({ item }) {
  const [split, setSplit] = useState(50)
  return (
    <div className="card p-4">
      <h3 className="font-extrabold text-[#102d59] mb-3">{item.title}</h3>
      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 select-none">
        <img src={item.afterImage} alt={`${item.title} after treatment`} className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 overflow-hidden border-r-2 border-white" style={{ width: `${split}%` }}>
          <img src={item.beforeImage} alt={`${item.title} before treatment`} className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
        </div>
        <span className="absolute top-3 left-3 rounded-full bg-white px-3 py-1 text-[10px] font-extrabold tracking-wider text-slate-700">BEFORE</span>
        <span className="absolute top-3 right-3 rounded-full bg-brand px-3 py-1 text-[10px] font-extrabold tracking-wider text-white">AFTER</span>
        <div className="absolute top-0 bottom-0 w-1 bg-white shadow pointer-events-none" style={{ left: `${split}%` }} />
        <input aria-label={`Drag to compare ${item.title} before and after photos`} className="absolute inset-x-3 bottom-3 w-[calc(100%-24px)] accent-brand" type="range" min="0" max="100" value={split} onChange={e => setSplit(Number(e.target.value))} />
      </div>
      <p className="text-xs text-slate-400 mt-3">Real clinical case photograph · Source: St Paul's Medical & Dental smile gallery.</p>
    </div>
  )
}

export default function BeforeAfter() {
  const [category, setCategory] = useState('All')
  const shown = useMemo(() => galleryItems.filter(x => category === 'All' || x.category === category), [category])
  return <>
    <section className="page-hero">
      <div className="container">
        <span className="eyebrow">Smile gallery</span>
        <h1 className="section-title">Before &amp; After</h1>
        <p className="muted max-w-2xl">Explore real dental treatment photographs and compare each case using the slider.</p>
      </div>
    </section>
    <section className="section">
      <div className="container">
        <SectionHeading eyebrow="Gallery" title="Compare treatment results" description="Move the slider across each photograph to compare the before and after images." />
        <div className="flex flex-wrap gap-2 mt-7">
          {galleryCategories.map(c => <button key={c} onClick={() => setCategory(c)} className={`px-4 py-2 rounded-full text-sm font-bold ${category === c ? 'bg-brand text-white' : 'bg-white text-slate-600 border border-slate-200'}`}>{c}</button>)}
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">{shown.map(x => <Comparison key={x.id} item={x} />)}</div>
        <p className="text-center text-sm text-slate-500 mt-9">Treatment outcomes vary from patient to patient. A dental consultation is required to understand individual suitability.</p>
        <p className="text-center text-xs text-slate-400 mt-3">Photographs are displayed as third-party reference material for this development demo. They are not Doctor Healix patient cases. Obtain written permission from the copyright owner before using them on a public or commercial website.</p>
      </div>
    </section>
  </>
}
