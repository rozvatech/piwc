import Navbar from '../components/Navbar'
import './WomenMinistryPage.css'
import { Wheat, HandHeart, Globe2, UtensilsCrossed, MapPin, Clock, CalendarDays } from 'lucide-react'

import img1 from '../assets/photos/IMG_0611-scaled.jpg'
import img2 from '../assets/photos/P13.jpg'
import img3 from '../assets/photos/IMG_9816.jpg'
import img4 from '../assets/photos/IMG_0178-scaled.jpg'

const LEADERS = [
  { name: 'Dcns. Ruth Amoah Koomson',     role: 'District Leader',  service: 'English Service' },
  { name: 'Dcns. Joyce Boatemaa',          role: 'Assistant Leader', service: 'Akan Service'    },
  { name: 'Dcns. Christina Owusu-Sekyere', role: 'Secretary',        service: 'English Service' },
  { name: 'Dcns. Faustina Dinku',          role: 'Member',           service: 'Akan Service'    },
  { name: 'Dcns. Mercy Akosua Yeboah',     role: 'Member',           service: 'English Service' },
]

const OBJECTIVES = [
  'Pray for the growth of the Church.',
  'Organise Seminars, Workshops, Lectures and Symposia — covering marriage enrichment, child welfare, business management, and family law.',
  'Promote the welfare of widows, orphans, and the needy.',
  'Carry out evangelism — preaching, witnessing and winning souls for the Lord.',
  'Train women to be responsible married women in the Church and society.',
  'Develop the talents of women to enhance their social, physical, spiritual and intellectual status.',
]

const HIGHLIGHTS = [
  { icon: Wheat,           title: 'Bread-Baking Project', desc: 'Born from the first Food Fair, this income-generating initiative is voluntarily run by one of our sisters.' },
  { icon: HandHeart,       title: 'Redemption Hour',      desc: 'A weekly Wednesday morning prayer meeting held at the Church\'s main auditorium.' },
  { icon: Globe2,          title: 'Soul-Winning Rallies', desc: 'Several rallies have been held at which many souls have come to the Lord.' },
  { icon: UtensilsCrossed, title: 'Food Fairs & Exhibitions', desc: 'Regular events that showcase the talents and enterprise of women in the ministry.' },
]

function getInitial(name: string) {
  return name.replace(/^(Dcns\.|Dcn\.|Eld\.|Mrs\.|Sis\.)\s*/i, '').trim()[0].toUpperCase()
}

export default function WomenMinistryPage() {
  return (
    <div className="wm-page">
      <Navbar />

      {/* Hero */}
      <div className="wm-hero" style={{ backgroundImage: `url(${img1})` }}>
        <div className="wm-hero-overlay" />
        <div className="wm-hero-content">
          <span className="wm-eyebrow">Ministries</span>
          <h1 className="wm-hero-title">Women's<br />Ministry</h1>
          <div className="wm-hero-rule" />
          <p className="wm-hero-sub">
            Empowering women in faith, family, and fellowship — every Tuesday as advertised.
          </p>
        </div>
      </div>

      {/* Intro quote */}
      <div className="wm-intro">
        <div className="wm-intro-inner">
          <p>
            Many women who had problems with child bearing have had breakthroughs whilst all manner
            of burdens have been lifted. We extend a hand of invitation to all and sundry to join us
            in fellowship on Tuesdays as will be advertised.
          </p>
        </div>
      </div>

      {/* Aims & Objectives */}
      <div className="wm-aims">
        <div className="wm-aims-img">
          <img src={img2} alt="Women in fellowship" />
          <div className="wm-aims-img-caption">
            <span>In line with the vision of the Church</span>
          </div>
        </div>
        <div className="wm-aims-text">
          <span className="wm-section-tag">Aims & Objectives</span>
          <h2>What We Stand For</h2>
          <ul className="wm-obj-list">
            {OBJECTIVES.map((o, i) => (
              <li key={i}>
                <span className="wm-obj-num">{String(i + 1).padStart(2, '0')}</span>
                <p>{o}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Highlights */}
      <div className="wm-highlights">
        <div className="wm-highlights-head">
          <span className="wm-section-tag">Ministry Initiatives</span>
          <h2>What We Do</h2>
          <p>From prayer to enterprise — the Women's Ministry touches every area of life.</p>
        </div>
        <div className="wm-highlights-grid">
          {HIGHLIGHTS.map(({ icon: Icon, title, desc }) => (
            <div className="wm-highlight-item" key={title}>
              <Icon size={22} strokeWidth={1.5} className="wm-highlight-icon" />
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Meetings Banner */}
      <div className="wm-meetings" style={{ backgroundImage: `url(${img3})` }}>
        <div className="wm-meetings-overlay" />
        <div className="wm-meetings-inner">
          <div className="wm-meeting-block">
            <MapPin size={22} strokeWidth={1.5} className="wm-meeting-icon" />
            <h3>District & Zonal Meetings</h3>
            <p>Meetings held at both district and zonal levels, demarcated all over Accra on days convenient to each zone.</p>
          </div>
          <div className="wm-meeting-divider" />
          <div className="wm-meeting-block">
            <Clock size={22} strokeWidth={1.5} className="wm-meeting-icon" />
            <h3>Redemption Hour</h3>
            <p>A prayer meeting held every <strong>Wednesday morning</strong> at the Church's main auditorium.</p>
          </div>
          <div className="wm-meeting-divider" />
          <div className="wm-meeting-block">
            <CalendarDays size={22} strokeWidth={1.5} className="wm-meeting-icon" />
            <h3>Tuesday Fellowship</h3>
            <p>General fellowship meetings held on <strong>Tuesdays as advertised</strong>. All are welcome.</p>
          </div>
        </div>
      </div>

      {/* Leadership */}
      <div className="wm-leadership">
        <div className="wm-leadership-left">
          <span className="wm-section-tag">Leadership</span>
          <h2>District Executive<br />Committee</h2>
          <p>The ministry is led by a dedicated executive committee committed to the growth and welfare of women in the church.</p>
          <div className="wm-leadership-img">
            <img src={img4} alt="Women ministry leadership" />
          </div>
        </div>
        <div className="wm-leaders-list">
          {LEADERS.map(l => (
            <div className="wm-leader-row" key={l.name}>
              <p className="wm-leader-name">{l.name}</p>
              <p className="wm-leader-role">{l.role}</p>
              <span className="wm-leader-service">{l.service}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
