import React from 'react'
import { useI18n } from '../i18n'

export default function Testimonials(){
  const {t} = useI18n()
  return (
    <div>
      <section className="section">
        <h1>{t.testimonials.title}</h1>
        {t.testimonials.items.map((it,i)=>(
          <div key={i} style={{display:'flex',gap:20,alignItems:'center',marginTop:16}}>
            <img src="/src/assets/person.jpg" style={{width:96,height:96,borderRadius:48}} alt="" />
            <div>
              <p style={{fontStyle:'italic'}}>“{it.text}”</p>
              <strong>{it.name}</strong><div>{it.extra}</div>
            </div>
          </div>
        ))}
      </section>
    </div>
  )
}
