import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App'
import Home from './pages/Home'
import About from './pages/About'
import WhyCommerce from './pages/WhyCommerce'
import Testimonials from './pages/Testimonials'
import Contact from './pages/Contact'
import Apply from './pages/Apply'
import { I18nProvider } from './i18n'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <I18nProvider>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<App />}>
            <Route index element={<Home />} />
            <Route path='about' element={<About />} />
            <Route path='why-commerce' element={<WhyCommerce />} />
            <Route path='testimonials' element={<Testimonials />} />
            <Route path='contact' element={<Contact />} />
            <Route path='apply' element={<Apply />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </I18nProvider>
  </React.StrictMode>
)
