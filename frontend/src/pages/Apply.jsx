import React, {useState} from 'react'
import axios from 'axios'
import { useI18n } from '../i18n'

export default function Apply(){
  const {t} = useI18n()
  const [form,setForm] = useState({name:'',email:'',phone:'',program:'',motivation:''})
  const [status,setStatus] = useState(null)

  const submit = async (e)=>{
    e.preventDefault()
    setStatus('sending')
    try{
      await axios.post('/api/apply', {name:form.name,email:form.email,phone:form.phone,program_interest:form.program,motivation:form.motivation})
      setStatus('sent')
      setForm({name:'',email:'',phone:'',program:'',motivation:''})
    }catch(err){
      console.error(err)
      setStatus('error')
    }
  }

  return (
    <div>
      <section className="section" style={{maxWidth:720}}>
        <h1>{t.apply.title}</h1>
        <p>{t.apply.intro}</p>
        <form onSubmit={submit} style={{marginTop:12}}>
          <div className="form-group"><input placeholder={t.nav.home === 'Home' ? 'Full Name' : 'Nom complet'} value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required /></div>
          <div className="form-group"><input type="email" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required /></div>
          <div className="form-group"><input placeholder="Phone" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} /></div>
          <div className="form-group"><input placeholder={t.nav.home === 'Home' ? 'Program Interest' : 'Programme d\'intérêt'} value={form.program} onChange={e=>setForm({...form,program:e.target.value})} /></div>
          <div className="form-group"><textarea rows={6} placeholder={t.nav.home === 'Home' ? 'Motivation Statement' : 'Lettre de motivation'} value={form.motivation} onChange={e=>setForm({...form,motivation:e.target.value})} /></div>
          <button className="btn-primary" type="submit">Submit Application</button>
        </form>
        {status==='sent' && <div style={{marginTop:12,color:'green'}}>Application submitted. Thank you!</div>}
        {status==='error' && <div style={{marginTop:12,color:'red'}}>Error submitting application.</div>}
      </section>
    </div>
  )
}
