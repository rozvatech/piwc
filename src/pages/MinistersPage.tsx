import Navbar from '../components/Navbar'
import './MinistersPage.css'

import bannerImg from '../assets/photos/IMG_0611-scaled.jpg'

// Replace these imports with the actual minister photos when available
import minister1 from '../assets/photos/IMG_9816.jpg'      // 835C4800
import minister2 from '../assets/photos/P13.jpg'           // Prof2
import minister3 from '../assets/photos/IMG_0573-scaled.jpg' // website-7
import minister4 from '../assets/photos/IMG_0178-scaled.jpg' // IMG_8961

const MINISTERS = [
  {
    img:   minister1,
    name:  'Aps. Samuel Gyau Obuobi',
    title: 'Resident Minister',
    color: '#d4521a',
  },
  {
    img:   minister2,
    name:  'Aps. Dr. Emmanuel K. Anim',
    title: 'Associate Minister',
    color: '#1a2a5e',
  },
  {
    img:   minister3,
    name:  'Rev. Prof. Kingsley K. Larbi',
    title: 'Associate Minister',
    color: '#3d4a2e',
  },
  {
    img:   minister4,
    name:  'Elder Evans Ayim',
    title: 'Presiding Elder',
    color: '#5a1e3c',
  },
]

export default function MinistersPage() {
  return (
    <div className="mp-page">
      <Navbar />

      {/* Banner */}
      <div className="mp-banner" style={{ backgroundImage: `url(${bannerImg})` }}>
        <div className="mp-banner-overlay" />
        <div className="mp-banner-content">
          <span className="mp-eyebrow">About Us</span>
          <h1 className="mp-banner-title">Ministers</h1>
          <div className="mp-banner-rule" />
          <p className="mp-banner-sub">
            Servant leaders guiding PIWC-Atomic in worship, discipleship and ministry.
          </p>
        </div>
      </div>

      {/* Ministers grid */}
      <div className="mp-grid-section">
        <div className="mp-grid">
          {MINISTERS.map(m => (
            <div className="mp-card" key={m.name}>
              <div className="mp-card-img-wrap">
                <img src={m.img} alt={m.name} />
                <div className="mp-card-img-overlay" />
              </div>
              <div className="mp-card-body" style={{ '--accent': m.color } as React.CSSProperties}>
                <div className="mp-card-accent-bar" />
                <p className="mp-card-title">{m.title}</p>
                <h2 className="mp-card-name">{m.name}</h2>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
