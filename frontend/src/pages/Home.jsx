import React from 'react'
import { Link } from 'react-router-dom'
import { useI18n } from '../i18n'

export default function Home(){
  const {t} = useI18n()
  return (
    <div>
      <section className="hero-section">
        <div className="left">
          <h1>{t.home.heroTitle}</h1>
          <p>{t.home.heroSubtitle}</p>
          <div className="cta">
            <Link to="/about"><button className="btn-primary">{t.nav.apply}</button></Link>
            <Link to="/apply"><button className="btn-outline">{t.nav.about}</button></Link>
          </div>
        </div>
        <div className="right">
          <img src="/src/assets/student.jpg" alt="student" style={{width:500,borderRadius:28}} />
        </div>
      </section>

      <section className="about-section">
        <div className="left">
          <h2>{t.nav.about}</h2>
          <p>{t.home.aboutIntro}</p>
          <Link to="/about" className="btn-outline">Learn More</Link>
        </div>
        <div className="right">
          <div className="service-card">
            <div className="icon coaching">
            <img src="/src/assets/validation.png" alt="student" style={{width:50}} />
            </div>
            <h4>Coaching</h4>
            <p>Expert guidance and support</p>
          </div>
          <div className="service-card">
            <div className="icon preparation">
            <img src="/src/assets/assistance_client.png" alt="student" style={{width:50}} />
            </div>
            <h4>Preparation</h4>
            <p>Test preparation and application assistance</p>
          </div>
          <div className="service-card">
            <div className="icon mentorship">
            <img src="/src/assets/poignee_de_main.png" alt="student" style={{width:50}} />
            </div>
            <h4>Mentorship</h4>
            <p>One-on-one mentorship with alumni</p>
          </div>
        </div>
      </section>

      <section className="team-section">
        <h2>Meet Our Team</h2>
        <div className="team-grid">
          <div className="team-member">
            <div className="avatar">
              <img src="/src/assets/picc.jpg" alt="NDIBA Florian" />
            </div>
            <h4>NDIBA Florian</h4>
            <div className="role">EDHEC MIM</div>
            <div className="department">Finance</div>
          </div>
          <div className="team-member">
            <div className="avatar">
              <img src="/src/assets/picc.jpg" alt="SYAPZE Yves" />
            </div>
            <h4>SYAPZE Yves</h4>
            <div className="role">HEC MIM</div>
            <div className="department">Finance</div>
          </div>
          <div className="team-member">
            <div className="avatar">
              <img src="/src/assets/picc.jpg" alt="KANAA Albert" />
            </div>
            <h4>KANAA Albert</h4>
            <div className="role">Centrale</div>
            <div className="department">Supply</div>
          </div>
          <div className="team-member">
            <div className="avatar">
              <img src="/src/assets/picc.jpg" alt="Luc Hanan" />
            </div>
            <h4>Luc Hanan</h4>
            <div className="role">EM Lyon MIM</div>
            <div className="department">Finance</div>
          </div>
        </div>
      </section>
      
      <section className="section">
        <h2>Services</h2>
        <div style={{display:'flex',gap:20}}>
          <div style={{flex:1}}><h3>Coaching</h3><p>Expert guidance and support</p></div>
          <div style={{flex:1}}><h3>Preparation</h3><p>Test preparation and application assistance</p></div>
          <div style={{flex:1}}><h3>Mentorship</h3><p>One-on-one mentorship with alumni</p></div>
        </div>
      </section>
    </div>
  )
}
