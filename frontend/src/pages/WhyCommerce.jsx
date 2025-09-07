import React from 'react'
import { useI18n } from '../i18n'

export default function WhyCommerce(){
  const {t} = useI18n()
  return (
    <div>
      <section className="section">
        <h1>{t.why.title}</h1>
        <p>{t.why.p1}</p>
        <h3>{t.why.salariesTitle}</h3>
        <ul>
          {t.why.salaries.map((s,i)=>(<li key={i}>{s}</li>))}
        </ul>
        <p><strong>{t.why.employers}</strong></p>
      </section>
    </div>
  )
}
