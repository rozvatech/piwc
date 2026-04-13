import Navbar from '../components/Navbar'
import './MenMinistryPage.css'
import { Crown, Home, Church, Briefcase } from 'lucide-react'

import img1 from '../assets/photos/IMG_0573-scaled.jpg'
import img2 from '../assets/photos/P13.jpg'
import img3 from '../assets/photos/IMG_9816.jpg'
import img4 from '../assets/photos/hero.jpg'

const LEADERS = [
  { name: 'Eld. Samuel Danso Adjarquah',   role: 'District Leader',  service: 'English Service' },
  { name: 'Bro. Prince Ayiku',             role: 'Assistant Leader', service: 'English Service' },
  { name: 'Eld. Justice Eric Kyei-Baffour',role: 'Member',           service: 'English Service' },
  { name: 'Bro. Diamond Addo',             role: 'Member',           service: 'English Service' },
  { name: 'Bro. George Fianku',            role: 'Member',           service: 'Akan Service'    },
]

const APPROACH = [
  {
    num: '01',
    title: 'Professional Outreach',
    desc: 'Reach out to various professional groups outside the church through our members in the various professions.',
  },
  {
    num: '02',
    title: 'Visitor Follow-Up',
    desc: 'Embark on vigorous and systematic follow-up of visitors to the centre.',
  },
  {
    num: '03',
    title: 'Breakfast & Dinner Meetings',
    desc: 'Organise breakfast and dinner meetings as strategic tools of evangelism.',
  },
]

const PILLARS = [
  { icon: Crown,     label: 'Image of God',      desc: 'Affirming the God-given identity and dignity of every man.' },
  { icon: Home,      label: 'Home Leadership',   desc: 'Equipping men to lead with love and wisdom in their families.' },
  { icon: Church,    label: 'Church Service',    desc: 'Mobilising men to serve actively in the body of Christ.' },
  { icon: Briefcase, label: 'Workplace Witness', desc: 'Encouraging men to be salt and light in their workplaces.' },
]

function getInitial(name: string) {
  return name.replace(/^(Eld\.|Bro\.|Dcn\.|Rev\.|Dr\.)\s*/i, '').trim()[0].toUpperCase()
}

export default function MenMinistryPage() {
  return (
    <div className="mm-page">
      <Navbar />

      {/* Hero */}
      <div className="mm-hero" style={{ backgroundImage: `url(${img1})` }}>
        <div className="mm-hero-overlay" />
        <div className="mm-hero-content">
          <span className="mm-eyebrow">Ministries · PEMEM</span>
          <h1 className="mm-hero-title">Men's<br />Ministry</h1>
          <div className="mm-hero-rule" />
          <p className="mm-hero-sub">"Man, the image and glory of God"</p>
        </div>
        <div className="mm-hero-tag">
          <span>PEMEM</span>
          <span className="mm-hero-tag-sub">Pentecost Men's Ministry</span>
        </div>
      </div>

      {/* Mission statement */}
      <div className="mm-mission">
        <div className="mm-mission-inner">
          <p>
            The Church recognizes the distinct position men hold in creation as the image of the
            living God and attests to the leadership responsibility placed by the Creator on man —
            at home, in the Church, at his workplace, and in the larger society in which he lives
            and works. It is in this regard that the Men's Ministry was born.
          </p>
        </div>
      </div>

      {/* Four Pillars */}
      <div className="mm-pillars">
        <div className="mm-pillars-head">
          <span className="mm-section-tag">Our Foundation</span>
          <h2>Four Spheres of Influence</h2>
        </div>
        <div className="mm-pillars-grid">
          {PILLARS.map(({ icon: Icon, label, desc }) => (
            <div className="mm-pillar-item" key={label}>
              <Icon size={22} strokeWidth={1.5} className="mm-pillar-icon" />
              <h3>{label}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* About + Image */}
      <div className="mm-about">
        <div className="mm-about-img">
          <img src={img2} alt="Men in fellowship" />
        </div>
        <div className="mm-about-text">
          <span className="mm-section-tag">About the Ministry</span>
          <h2>Gathering &amp; Teaching<br />the Men of the Church</h2>
          <p>
            Pentecost Men's Ministry seeks to cater for the interests of all men in the church,
            providing a forum for gathering and teaching the church's male population in all
            aspects of Christian life.
          </p>
          <p>
            The Ministry meets <strong>once a month</strong> to discuss subjects on health,
            marriage enrichment, business management, and legal matters.
          </p>
          <p>
            In recent times, the ministry has played key roles in the organisation of{' '}
            <strong>Gospel Morning Services</strong> during which several souls have been won for
            the Lord. It also has a programme of fraternizing with visitors to the Sunday morning
            services — contributing in no small way to the growth of the church.
          </p>
          <p>
            The Fellowship also caters substantially to the <strong>financial needs</strong> of
            some members and supports effectively the ministry of other ministries.
          </p>
        </div>
      </div>

      {/* Triangular Approach */}
      <div className="mm-approach" style={{ backgroundImage: `url(${img3})` }}>
        <div className="mm-approach-overlay" />
        <div className="mm-approach-inner">
          <div className="mm-approach-head">
            <span className="mm-section-tag light">Strategy</span>
            <h2>The Triangular<br />Approach</h2>
            <p>To win souls for the kingdom and be a family-based ministry, the fellowship pursues three strategic pillars.</p>
          </div>
          <div className="mm-approach-cards">
            {APPROACH.map(a => (
              <div className="mm-approach-card" key={a.num}>
                <span className="mm-approach-num">{a.num}</span>
                <h3>{a.title}</h3>
                <p>{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Leadership */}
      <div className="mm-leadership">
        <div className="mm-leadership-head">
          <span className="mm-section-tag light">Leadership</span>
          <h2>District Executive</h2>
        </div>
        <div className="mm-leaders-list">
          {LEADERS.map(l => (
            <div className="mm-leader-row" key={l.name}>
              <p className="mm-leader-name">{l.name}</p>
              <p className="mm-leader-role">{l.role}</p>
              <span className="mm-leader-service">{l.service}</span>
            </div>
          ))}
        </div>
        <div className="mm-closing">
          <div className="mm-closing-line" />
          <p>It is our prayer that the years ahead will see the Fellowship live up to its slogan —</p>
          <blockquote>"Man, the image and glory of God"</blockquote>
          <span>To God be all the glory.</span>
        </div>
      </div>
    </div>
  )
}
