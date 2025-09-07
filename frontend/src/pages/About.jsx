import React from 'react'
import { useI18n } from '../i18n'

export default function About(){
  const {t} = useI18n()
  return (
    <div>
      <section className="section">
        <h1>{t.about.title}</h1>
        <p>{t.about.p1}</p>
      </section>

      <section className="section">
        <h2>{t.about.executiveSummaryTitle}</h2>
        <p>{t.about.executiveSummary}</p>
      </section>

      <section className="section">
        <h2>{t.about.objectivesTitle}</h2>
        <ul>
          {t.about.objectives.map((o,i)=>(<li key={i}>{o}</li>))}
        </ul>
      </section>

      <section className="section">
        <h2>{t.about.pillarsTitle}</h2>
        <ul>
          {t.about.pillars.map((p,i)=>(<li key={i}>{p}</li>))}
        </ul>
      </section>
    </div>
  )
}
