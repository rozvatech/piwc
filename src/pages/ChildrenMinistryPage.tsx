import { Cross, HandHeart, Bus, Globe2 } from 'lucide-react'
import Navbar from '../components/Navbar'
import './ChildrenMinistryPage.css'

import img1 from '../assets/photos/IMG_3867.jpg'
import img2 from '../assets/photos/835C8815.jpg'

const LEADERS = [
  { name: 'Eld. Matthew Kwadwo Nkansah',  role: 'Patron',           service: 'English Service' },
  { name: 'Dcn. John Arko Koomson',        role: 'District Leader',  service: 'English Service' },
  { name: 'Mrs. Gloria Nketsia-Amponsah',  role: 'Assistant Leader', service: 'Akan Service'    },
  { name: 'Mrs. Sarah Kyei',               role: 'Secretary',        service: 'English Service' },
  { name: 'Dcns. Esther Korkor Nani',      role: 'Member',           service: 'English Service' },
  { name: 'Sis. Gladys Boatemaa',          role: 'Member',           service: 'Akan Service'    },
]

const CLASSES = [
  { name: 'Emmanuel Class', ages: 'Ages 1 – 6',   color: '#e8a020', desc: 'Our youngest members begin their journey of faith in a nurturing, play-based environment.' },
  { name: 'Rhoda Class',    ages: 'Ages 7 – 9',   color: '#d4521a', desc: 'Children grow in Bible knowledge, memory verses, and foundational Christian values.' },
  { name: 'Daniel Class',   ages: 'Ages 10 – 13', color: '#3d4a2e', desc: 'Pre-teens are equipped with deeper discipleship before transitioning to the Youth Ministry.' },
]

const ACTIVITIES = [
  { icon: Cross,      label: 'Conventions'       },
  { icon: HandHeart,  label: 'Prayer Meetings'   },
  { icon: Bus,        label: 'Excursions'        },
  { icon: Globe2,     label: 'Outreach Programmes' },
]

function getInitial(name: string) {
  const cleaned = name.replace(/^(Eld\.|Dcn\.|Dcns\.|Mrs\.|Sis\.|Dr\.)\s*/i, '').trim()
  return cleaned[0].toUpperCase()
}

export default function ChildrenMinistryPage() {
  return (
    <div className="cm-page">
      <Navbar />

      {/* Hero */}
      <div className="cm-hero">
        <div className="cm-hero-img-wrap">
          <img src={img1} alt="Children Ministry" className="cm-hero-img" />
          <div className="cm-hero-overlay" />
        </div>
        <div className="cm-hero-content">
          <span className="cm-eyebrow">Ministries</span>
          <h1 className="cm-hero-title">Children<br />Ministry</h1>
          <div className="cm-hero-rule" />
          <p className="cm-hero-sub">
            Training children in the fear of the Lord — raising tomorrow's leaders today.
          </p>
        </div>
      </div>

      {/* Vision Banner */}
      <div className="cm-vision">
        <div className="cm-vision-inner">
          <span className="cm-quote">"</span>
          <p>
            It is the vision of the movement that all children who pass through the movement will
            grow in the grace and knowledge of our Lord Jesus Christ and also to allow the Word of
            God richly dwell and play a pivotal role in their lives.
          </p>
        </div>
      </div>

      {/* About + Image */}
      <div className="cm-about">
        <div className="cm-about-text">
          <span className="cm-section-tag">About the Ministry</span>
          <h2>An Integral Part<br />of the Church</h2>
          <p>
            The Children are an integral part of the Church, and are destined to take the mantle
            of leadership in future. The Ministry since its establishment has therefore been
            training the children in the fear of the Lord.
          </p>
          <p>
            The ministry has also embarked on a number of activities such as conventions, prayer
            meetings, excursions and outreach programmes, manned ably by dedicated and selfless
            leaders and teachers.
          </p>
          <div className="cm-activities">
            {ACTIVITIES.map(({ icon: Icon, label }) => (
              <div className="cm-activity" key={label}>
                <Icon size={15} strokeWidth={2} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="cm-about-img">
          <img src={img2} alt="Children in ministry" />
        </div>
      </div>

      {/* Age Classes + Leadership */}
      <div className="cm-classes-leadership">
        <div className="cm-classes-side">
          <span className="cm-section-tag">Age Groups</span>
          <h2>Our Classes</h2>
          <p className="cm-classes-sub">Children are grouped by age to ensure focused, age-appropriate discipleship.</p>
          <div className="cm-classes-grid">
            {CLASSES.map(c => (
              <div className="cm-class-row" key={c.name} style={{ '--accent': c.color } as React.CSSProperties}>
                <div className="cm-class-dot" />
                <div>
                  <p className="cm-class-name">{c.name}</p>
                  <span className="cm-class-ages">{c.ages}</span>
                  <p className="cm-class-desc">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="cm-classes-note">
            From the Daniel Class, children transition into the <strong>Teenage Class</strong> of the Youth Ministry.
          </p>
        </div>

        <div className="cm-leadership-side">
          <span className="cm-section-tag light">Leadership</span>
          <h2>Our Leaders &amp; Teachers</h2>
          <div className="cm-leaders-list">
            {LEADERS.map(l => (
              <div className="cm-leader-row" key={l.name}>
                <p className="cm-leader-name">{l.name}</p>
                <p className="cm-leader-role">{l.role}</p>
                <span className="cm-leader-service">{l.service}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
