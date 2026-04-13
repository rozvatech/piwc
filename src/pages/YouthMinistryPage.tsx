import Navbar from '../components/Navbar'
import './YouthMinistryPage.css'
import { Drama, Music2, HandHeart, PenLine, ClipboardList, BookOpen } from 'lucide-react'

import img1 from '../assets/photos/P15.jpg'
import img2 from '../assets/photos/IMG_0611-scaled.jpg'
import img3 from '../assets/photos/piwc1.jpg'
import img4 from '../assets/photos/IMG_0178-scaled.jpg'

const LEADERS = [
  { name: 'Rev. Dr. Emmanuel Kwesi Anim', role: 'Patron',           service: 'English Service' },
  { name: 'Dcn. Sheriff Odonkor',         role: 'District Leader',  service: 'Akan Service'    },
  { name: 'Dcn. Stephen Nyamekye',        role: 'Assistant Leader', service: 'English Service' },
  { name: 'Bro. Peter D\'Almeida',        role: 'Secretary',        service: 'English Service' },
  { name: 'Bro. Kwame Owusu-Sekyere',     role: 'Member',           service: 'English Service' },
  { name: 'Mrs. Naomi Ohene Oti',         role: 'Member',           service: 'Akan Service'    },
]

const OBJECTIVES = [
  { num: '01', text: 'Prepare members to be examples to their peers in speech and conduct, thereby glorifying God with their lives.' },
  { num: '02', text: 'Equip growing adolescents and youth to mature into model adults ready for ministry and future leadership roles.' },
  { num: '03', text: 'Offer guidance and counselling in career choice, education transitions, study life, job opportunities, and relationships.' },
  { num: '04', text: 'Rescue the perishing — especially peers in schools, communities, and even within the Church.' },
  { num: '05', text: 'Provide an avenue for youth to put to good use the gifts and abilities that God has placed in them.' },
]

const DEPARTMENTS = [
  { icon: Drama,         label: 'Drama & Choreography' },
  { icon: Music2,        label: 'Music'                },
  { icon: HandHeart,     label: 'Prayer & Evangelism'  },
  { icon: PenLine,       label: 'Writers & Debaters'   },
  { icon: ClipboardList, label: 'Organising'           },
  { icon: BookOpen,      label: 'Christian Education'  },
]

const MEETINGS = [
  { title: 'Teens Service',  day: 'Every Sunday',       time: 'Concurrent with adult service', color: '#d4521a' },
  { title: 'Youth Service',  day: 'Specific Tuesdays',  time: '6:00 PM — Youth Auditorium',    color: '#3d4a2e' },
  { title: 'Camp Meeting',   day: 'Annual',             time: 'Date announced',                color: '#1a2a5e' },
  { title: 'Personal Dev. Seminar', day: 'Periodic',   time: 'Sharpening members for opportunities', color: '#7a3a8a' },
]

function getInitial(name: string) {
  return name.replace(/^(Rev\.|Dr\.|Dcn\.|Dcns\.|Bro\.|Sis\.|Mrs\.|Mr\.)\s*/gi, '').trim()[0].toUpperCase()
}

export default function YouthMinistryPage() {
  return (
    <div className="ym-page">
      <Navbar />

      {/* Hero */}
      <div className="ym-hero" style={{ backgroundImage: `url(${img1})` }}>
        <div className="ym-hero-overlay" />
        <div className="ym-hero-content">
          <span className="ym-eyebrow">Ministries</span>
          <h1 className="ym-hero-title">Youth<br />Ministry</h1>
          <div className="ym-hero-rule" />
          <p className="ym-hero-sub">Ages 13 – 30 · Tuesdays at 6:00 PM · Youth Auditorium</p>
        </div>
        <div className="ym-hero-badge">
          <span className="ym-badge-num">13–30</span>
          <span className="ym-badge-label">Age Group</span>
        </div>
      </div>

      {/* Intro */}
      <div className="ym-intro">
        <div className="ym-intro-inner">
          <p>
            We are aware of the pressures that our young people face today. Our Youth Ministry is
            organised to help our younger brothers and sisters maintain a constant Christian witness
            at school, home, church and at play — whilst encouraging them in their faith.
          </p>
        </div>
      </div>

      {/* Objectives */}
      <div className="ym-objectives">
        <div className="ym-objectives-left">
          <span className="ym-section-tag">What We Seek To Do</span>
          <h2>Our Five<br />Objectives</h2>
          <div className="ym-obj-img">
            <img src={img2} alt="Youth in ministry" />
          </div>
        </div>
        <div className="ym-objectives-right">
          {OBJECTIVES.map(o => (
            <div className="ym-obj-item" key={o.num}>
              <span className="ym-obj-num">{o.num}</span>
              <p className="ym-obj-text">{o.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Meetings */}
      <div className="ym-meetings">
        <div className="ym-meetings-head">
          <span className="ym-section-tag">When We Meet</span>
          <h2>Ministry Activities</h2>
        </div>
        <div className="ym-meetings-grid">
          {MEETINGS.map(m => (
            <div className="ym-meeting-card" key={m.title}>
              <h3>{m.title}</h3>
              <p className="ym-meeting-day">{m.day}</p>
              <p className="ym-meeting-time">{m.time}</p>
            </div>
          ))}
        </div>
        <div className="ym-meetings-note">
          <p>
            Activities include <strong>Bible Studies</strong>, <strong>General Discussions & Fora</strong>,
            <strong> Talks & Teaching Services</strong>, and the annual <strong>Camp Meetings</strong>.
          </p>
        </div>
      </div>

      {/* Departments + Image */}
      <div className="ym-depts-wrap">
        <div className="ym-depts-img">
          <img src={img3} alt="Youth departments" />
        </div>
        <div className="ym-depts">
          <span className="ym-section-tag">Our Structure</span>
          <h2>Ministry<br />Departments</h2>
          <p className="ym-depts-sub">
            To ensure programmes are effectively packaged for maximum impact, the Ministry
            operates through six dedicated departments.
          </p>
          <div className="ym-depts-list">
            {DEPARTMENTS.map(({ icon: Icon, label }) => (
              <div className="ym-dept-row" key={label}>
                <Icon size={16} strokeWidth={2} className="ym-dept-icon" />
                <span className="ym-dept-label">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Banner + Leadership */}
      <div className="ym-cta-leadership">
        <div className="ym-cta" style={{ backgroundImage: `url(${img4})` }}>
          <div className="ym-cta-overlay" />
          <div className="ym-cta-inner">
            <h2>Join Us This Tuesday</h2>
            <p>
              Why don't you join us on advertised Tuesdays at <strong>6:00 PM</strong> at the
              Youth Auditorium for an encounter with the Lord?
            </p>
            <span className="ym-cta-promise">Your life will never be the same again.</span>
          </div>
        </div>

        <div className="ym-leadership">
          <span className="ym-section-tag light">Leadership</span>
          <h2>District Executive</h2>
          <div className="ym-leaders-list">
            {LEADERS.map(l => (
              <div className="ym-leader-row" key={l.name}>
                <p className="ym-leader-name">{l.name}</p>
                <p className="ym-leader-role">{l.role}</p>
                <span className="ym-leader-service">{l.service}</span>
              </div>
            ))}
          </div>
          <p className="ym-leadership-prayer">
            It is the prayer of the leadership that the members in the Centre who are predominantly
            youth will rise up and take their rightful place in God's kingdom — for the work is
            indeed plentiful.
          </p>
        </div>
      </div>
    </div>
  )
}
