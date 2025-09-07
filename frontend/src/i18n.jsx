import React, { createContext, useContext, useState } from 'react'

const I18nContext = createContext()

// Content taken from PRESENTATION AST AFRIQUE.pdf (French) and direct English translations
const content = {
  fr: {
    siteTitle: 'AST Afrique',
    nav: { home:'Accueil', about:'À propos', why:'Pourquoi une école de commerce', testimonials:'Témoignages', contact:'Contact', apply:'Postuler' },
    home: {
      heroTitle: 'Connecting African Students to Global Opportunities',
      heroSubtitle: 'Nos programmes vous préparent aux meilleures écoles internationales de commerce',
      aboutIntro: 'AST Afrique est dédiée à aider les étudiants africains à accéder aux meilleures écoles internationales de commerce. Nous fournissons coaching, préparation et mentorat pour améliorer votre candidature.'
    },
    about: {
      title: 'Qui Nous Sommes',
      p1: `Nous sommes une association fondée par des étudiants de l’UCAC-ICAM, convaincus que l’avenir académique et professionnel des ingénieurs, des commerciaux et même des marketistes passe aussi par l’ouverture aux grandes écoles de management. Inspirés par nos propres parcours au sein d’institutions sélectives telles que HEC, EDHEC ou CentraleSupélec, nous avons décidé de mutualiser nos expériences pour accompagner d’autres étudiants désireux de suivre cette voie. Notre mission est simple : inspirer, transmettre et accompagner. Nous voulons mettre en place un cadre structuré où les étudiants peuvent bénéficier de préparation académique, de coaching personnalisé et surtout d’un réseau de pairs et de mentors qui partagent les mêmes ambitions. À travers cette démarche, nous construisons une communauté d’entraide tournée vers l’excellence et l’ouverture internationale.`,
      executiveSummaryTitle: 'Résumé exécutif',
      executiveSummary: `Ce projet vise à créer un programme de préparation et d’accompagnement destiné aux étudiants ingénieurs et de commerce souhaitant candidater à des Masters en Management dans des grandes écoles européennes telles que HEC, ESSEC, emlyon, NEOMA et EDHEC. Conscients que le principal frein pour de nombreux étudiants réside dans le manque d’informations fiables, claires et centralisées, nous voulons faire de l’accès à l’information un pilier fondamental de notre action. À travers des campagnes de sensibilisation, des ateliers pratiques et la mise en place de canaux de communication adaptés, nous permettons à chaque étudiant intéressé de disposer des ressources nécessaires pour s’orienter, se préparer et candidater efficacement.`,
      objectivesTitle: 'Nos Objectifs',
      objectives: [
        'Démocratiser l’accès à l’information',
        'Préparer efficacement aux épreuves (TAGE MAGE, TOEIC, entretiens)',
        'Accompagner dans la constitution des dossiers',
        'Créer une communauté solidaire et ambitieuse',
        'Développer un modèle durable et réplicable'
      ],
      pillarsTitle: 'Nos Piliers',
      pillars: ['Savoir','Excellence','Communauté','Durabilité']
    },
    why: {
      title: 'Pourquoi une école de commerce ?',
      p1: `Ce projet vise à présenter les opportunités offertes par les écoles de commerce pour les ingénieurs et profils techniques. Les écoles de commerce ouvrent des portes vers des carrières en conseil, finance, management de produit, stratégie, et rôles internationaux.`,
      salariesTitle: 'Estimations de salaires (exemples)',
      salaries: ['Postes juniors: 30k - 45k EUR', 'Niveau intermédiaire: 50k - 80k EUR', 'Postes seniors: 90k+ EUR'],
      employers: 'Employeurs typiques: cabinets de conseil (McKinsey, BCG), banques, équipes produit tech, start-ups et multinationales.'
    },
    testimonials: {
      title: 'Témoignages',
      items: [{name:'Diana', text:'Le programme AST Afrique a été déterminant pour moi. J’ai reçu un coaching personnalisé et un accompagnement à chaque étape.', extra:'Étudiante NEOMA MIM'}]
    },
    contact: {
      title: 'Contactez-nous',
      intro: 'Avez-vous des questions ou des demandes ? N’hésitez pas à nous contacter.'
    },
    apply: {
      title: 'Formulaire de candidature',
      intro: 'Remplissez le formulaire et notre équipe vous contactera.'
    }
  },
  en: {
    siteTitle: 'AST Afrique',
    nav: { home:'Home', about:'About', why:'Why a Commerce School', testimonials:'Testimonials', contact:'Contact', apply:'Apply Now' },
    home: {
      heroTitle: 'Connecting African Students to Global Opportunities',
      heroSubtitle: 'Our programs prepare you for top international business schools',
      aboutIntro: 'AST Afrique is dedicated to helping African students access top international business schools. We provide coaching, preparation, and mentorship to enhance your application.'
    },
    about: {
      title: 'Who We Are',
      p1: `We are an association founded by students of UCAC-ICAM, convinced that the academic and professional future of engineers, commerce students and marketers also goes through opening to major management schools. Inspired by our own journeys in selective institutions such as HEC, EDHEC or CentraleSupélec, we decided to pool our experiences to support other students wishing to follow this path. Our mission is simple: inspire, pass on knowledge and support. We want to set up a structured framework where students can benefit from academic preparation, personalized coaching and above all a network of peers and mentors who share the same ambitions. Through this approach, we are building a supportive community oriented towards excellence and international openness.`,
      executiveSummaryTitle: 'Executive Summary',
      executiveSummary: `This project aims to create a preparation and support program for engineering and commerce students wishing to apply for Master's degrees in Management at leading European schools such as HEC, ESSEC, emlyon, NEOMA and EDHEC. Aware that the main barrier for many students is the lack of reliable, clear and centralized information, we want to make access to information a fundamental pillar of our action. Through awareness campaigns, practical workshops and the establishment of appropriate communication channels, we enable each interested student to have the resources necessary to orient themselves, prepare and apply effectively.`,
      objectivesTitle: 'Our Objectives',
      objectives: [
        'Democratize access to information',
        'Effectively prepare for tests (TAGE MAGE, TOEIC, interviews)',
        'Support application filing',
        'Create a supportive and ambitious community',
        'Develop a sustainable and replicable model'
      ],
      pillarsTitle: 'Our Pillars',
      pillars: ['Knowledge','Excellence','Community','Sustainability']
    },
    why: {
      title: 'Why a Commerce School?',
      p1: `This project aims to present the opportunities offered by business schools for engineers and technical profiles. Business schools open doors to careers in consulting, finance, product management, strategy, and international roles.`,
      salariesTitle: 'Salary estimates (examples)',
      salaries: ['Junior roles: 30k - 45k EUR', 'Mid-level: 50k - 80k EUR', 'Senior roles: 90k+ EUR'],
      employers: 'Typical employers: consulting firms (McKinsey, BCG), banks, tech product teams, start-ups and multinationals.'
    },
    testimonials: {
      title: 'Testimonials',
      items: [{name:'Diana', text:'The AST Afrique program was a game-changer for me. I received personalized coaching and guidance every step of the way.', extra:'NEOMA MIM student'}]
    },
    contact: {
      title: 'Contact Us',
      intro: 'Have any questions or inquiries? Feel free to reach out!'
    },
    apply: {
      title: 'Application Form',
      intro: 'Fill the form and our team will contact you.'
    }
  }
}

export function I18nProvider({children}){
  const [lang,setLang] = useState('fr') // default French
  return (
    <I18nContext.Provider value={{lang,setLang,t:content[lang]}}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n(){
  return useContext(I18nContext)
}
