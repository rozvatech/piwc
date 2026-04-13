import Navbar from '../components/Navbar'
import './EvangelismMinistryPage.css'
import { Link2, Baby, Stethoscope, Feather, BookOpen, Users } from 'lucide-react'

import img1 from '../assets/photos/IMG_0178-scaled.jpg'
import img2 from '../assets/photos/P15.jpg'
import img3 from '../assets/photos/IMG_0611-scaled.jpg'

const LEADERS = [
  { name: 'Eld. Ishmael Edjekumhene', role: 'District Leader',  service: 'English Service' },
  { name: 'Dcn. Solomon Ampaabeng',   role: 'Assistant Leader', service: 'Akan Service'    },
  { name: 'Vacant',                   role: 'Secretary',        service: 'English Service' },
  { name: 'Dcn. Carlos Gbedzehah',    role: 'Member',           service: 'Akan Service'    },
  { name: 'Sis. Vera Owusu Ansah',    role: 'Member',           service: 'English Service' },
]

const FUNCTIONS = [
  {
    num: '01',
    title: 'Soul Winning',
    desc: 'Carry out evangelism — preaching, witnessing and winning souls for the Lord.',
  },
  {
    num: '02',
    title: 'Church Participation',
    desc: 'Encourage members to participate in the full programmes and activities of the Church and expose them to the various ministries.',
  },
  {
    num: '03',
    title: 'Outreach Planning',
    desc: 'Afford members the opportunity to plan and organise evangelism programmes in villages, towns and cities.',
  },
]

const OUTREACHES = [
  { icon: Link2,        label: 'Prisons Ministry'     },
  { icon: Baby,         label: 'Street Children'      },
  { icon: Stethoscope,  label: 'Medical Outreaches'   },
  { icon: Feather,      label: 'Widows Ministry'      },
  { icon: BookOpen,     label: 'New Converts Classes' },
  { icon: Users,        label: 'Follow-up Team'       },
]

function getInitial(name: string) {
  if (name === 'Vacant') return '?'
  return name.replace(/^(Eld\.|Dcn\.|Dcns\.|Bro\.|Sis\.|Rev\.|Dr\.)\s*/i, '').trim()[0].toUpperCase()
}

export default function EvangelismMinistryPage() {
  return (
    <div className="em-page">
      <Navbar />

      {/* Hero */}
      <div className="em-hero" style={{ backgroundImage: `url(${img1})` }}>
        <div className="em-hero-overlay" />
        <div className="em-hero-content">
          <span className="em-eyebrow">Ministries</span>
          <h1 className="em-hero-title">Evangelism<br />Ministry</h1>
          <div className="em-hero-rule" />
          <p className="em-hero-sub">The evangelistic wing of PIWC Atomic</p>
        </div>
      </div>

      {/* Great Commission */}
      <div className="em-commission">
        <div className="em-commission-inner">
          <span className="em-commission-ref">Matthew 28:18–20</span>
          <blockquote>
            "I have been given complete authority in heaven and on earth. Therefore, go and make
            disciples of all the nations, baptizing them in the name of the Father and the Son and
            the Holy Spirit. Teach these new disciples to obey all the commands I have given you.
            And be sure of this: I am with you always, even to the end of the age."
          </blockquote>
        </div>
      </div>

      {/* Functions */}
      <div className="em-functions">
        <div className="em-functions-text">
          <span className="em-section-tag">Our Mandate</span>
          <h2>Functions of the<br />Ministry</h2>
          <p>
            The Evangelism Ministry is the evangelistic wing of the Church, open to all members
            but <strong>mandatory for members aged 20–40</strong>.
          </p>
          <div className="em-func-list">
            {FUNCTIONS.map(f => (
              <div className="em-func-item" key={f.num}>
                <span className="em-func-num">{f.num}</span>
                <div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="em-functions-img">
          <img src={img2} alt="Evangelism outreach" />
        </div>
      </div>

      {/* Outreach Areas */}
      <div className="em-outreach">
        <div className="em-outreach-head">
          <span className="em-section-tag">Coordinated Activities</span>
          <h2>Areas of Outreach</h2>
          <p>The Ministry co-ordinates all evangelism activities across these key areas.</p>
        </div>
        <div className="em-outreach-grid">
          {OUTREACHES.map(({ icon: Icon, label }) => (
            <div className="em-outreach-item" key={label}>
              <Icon size={22} strokeWidth={1.5} className="em-outreach-icon" />
              <span className="em-outreach-label">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Closing Scripture Banner */}
      <div className="em-banner" style={{ backgroundImage: `url(${img3})` }}>
        <div className="em-banner-overlay" />
        <div className="em-banner-inner">
          <p className="em-banner-quote">
            "And the Good News about the Kingdom will be preached throughout the whole world,
            so that all nations will hear it; and then, finally, the end will come."
          </p>
          <p className="em-banner-call">
            We solicit your prayer support for the Evangelism Ministry and all who are slaves to the Good News.
          </p>
        </div>
      </div>

      {/* Leadership */}
      <div className="em-leadership">
        <div className="em-leadership-head">
          <span className="em-section-tag light">Leadership</span>
          <h2>District Executive</h2>
        </div>
        <div className="em-leaders-list">
          {LEADERS.map(l => (
            <div className={`em-leader-row${l.name === 'Vacant' ? ' em-vacant' : ''}`} key={l.name}>
              <p className="em-leader-name">{l.name === 'Vacant' ? 'Position Vacant' : l.name}</p>
              <p className="em-leader-role">{l.role}</p>
              <span className="em-leader-service">{l.service}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
