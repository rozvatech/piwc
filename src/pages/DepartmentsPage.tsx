import Navbar from '../components/Navbar'
import './DepartmentsPage.css'

import imgHero    from '../assets/photos/IMG_9816.jpg'
import imgUsher   from '../assets/photos/IMG_0178-scaled.jpg'
import imgMusic   from '../assets/photos/P13.jpg'
import imgPrayer  from '../assets/photos/IMG_0573-scaled.jpg'
import imgPrisons from '../assets/photos/IMG_3867.jpg'
import imgFollowup from '../assets/photos/P15.jpg'
import imgCounsel from '../assets/photos/IMG_0611-scaled.jpg'
import imgOther   from '../assets/photos/piwc1.jpg'


const USHERING_LEADERS = [
  { name: 'Eld. J.S. Tevi-Hagan',       role: 'Leader'              },
  { name: "Deac's Philomena Sam",        role: 'Assistant Leader'    },
  { name: "Deac's Efua Garbrah-Sarfo",   role: 'Member'              },
  { name: "Deac's Dorcas Okine",         role: 'Member'              },
  { name: 'Mrs. Mercy Yeboah',           role: 'Secretary'           },
  { name: 'Mrs. Isabella Asare',         role: 'Financial Secretary' },
]

const MUSIC_LEADERS = [
  { name: 'Deac. Isaac Dwamena',  role: 'Leader'           },
  { name: 'Eld. Kwabena Afoakwa', role: 'Assistant Leader' },
]

const FOLLOWUP_LEADERS = [
  { name: 'Dcn. Victor Owusu',           role: 'Chairman' },
  { name: 'Eld. Charles Ohene Oti',      role: 'Member'   },
  { name: 'Dcns. Cynthia Otsyina',       role: 'Member'   },
  { name: 'Dcns. Rosemond Ayim',         role: 'Member'   },
  { name: 'Dcn. Albert Bakai Larbi',     role: 'Member'   },
  { name: 'Dcn. Emmanuel Nyarko Tetteh', role: 'Member'   },
  { name: 'Bro. Charles Akanyako',       role: 'Member'   },
]

const COUNSEL_LEADERS = [
  { name: 'Mrs. Eugenia Atta-Sonno',       role: 'Chairperson' },
  { name: 'Mrs. Florence Naa-Bessa Larbi', role: 'Member'      },
  { name: 'Dcn. Kwadwo Adjabeng',          role: 'Member'      },
  { name: 'Mrs. Victoria Asah-Offei',      role: 'Member'      },
  { name: 'Dr. Matthew Edusei',            role: 'Member'      },
  { name: 'Bro. Eric Fosu-Kwabi',          role: 'Member'      },
  { name: 'Mrs. Gladys Owusu Sefah',       role: 'Member'      },
]

const OTHER_COMMITTEES = [
  'Finance Committee', 'Home Cells Oversight Committee', 'Missions Committee',
  'Estates Committee', 'Welfare Committee', 'PENTSOS Committee',
  'Marriage Committee', 'Pensions Committee', 'Ministerial Committee',
  'Bible Study Committee', 'Audit Team', 'Protocol Committee',
  'Media Committee', 'Educational Endowment Fund Committee',
]

function FlatList({ leaders }: { leaders: { name: string; role: string }[] }) {
  return (
    <div className="dp-flat-list">
      {leaders.map(l => (
        <div className="dp-flat-row" key={l.name}>
          <p className="dp-flat-name">{l.name}</p>
          <p className="dp-flat-role">{l.role}</p>
        </div>
      ))}
    </div>
  )
}

function SingleLeader({ name, role, light }: { name: string; role: string; light?: boolean }) {
  return (
    <div className={`dp-single-leader${light ? ' light' : ''}`}>
      <p className="dp-sl-name">{name}</p>
      <p className="dp-sl-role">{role}</p>
    </div>
  )
}

export default function DepartmentsPage() {
  return (
    <div className="dp-page">
      <Navbar />

      {/* Hero */}
      <div className="dp-hero" style={{ backgroundImage: `url(${imgHero})` }}>
        <div className="dp-hero-overlay" />
        <div className="dp-hero-content">
          <span className="dp-eyebrow">Ministries</span>
          <h1 className="dp-hero-title">Departments &amp;<br />Committees</h1>
          <div className="dp-hero-rule" />
          <p className="dp-hero-sub">Serving together — every department, one body.</p>
        </div>
      </div>

      {/* Dept nav */}
      <div className="dp-nav">
        {['Ushering', 'Royal Vessels', 'Prayer Force', 'Medical', 'Prisons', 'Follow-up', 'Counselling', 'Other Committees'].map(label => (
          <a key={label} href={`#${label.toLowerCase().replace(/\s+/g, '-')}`} className="dp-nav-link">{label}</a>
        ))}
      </div>

      {/* ── Ushering Team ── */}
      <section id="ushering" className="dp-section dp-section-light">
        <div className="dp-section-img">
          <img src={imgUsher} alt="Ushering Team" />
        </div>
        <div className="dp-section-body">
          <span className="dp-tag">Department</span>
          <h2>Ushering Team</h2>
          <p>
            A group of young ladies and gentlemen dedicated to service in the house of God.
            Their primary calling is to receive members and visitors and ensure that each person
            feels at home. They help maintain order and assist people with other needs when they arise.
          </p>
          <p className="dp-invite">
            If you are a people-oriented person with a warm spirit, you are most welcome to join us in service.
          </p>
          <FlatList leaders={USHERING_LEADERS} />
        </div>
      </section>

      {/* ── Royal Vessels ── */}
      <section id="royal-vessels" className="dp-section dp-section-dark">
        <div className="dp-section-body">
          <span className="dp-tag light">Department</span>
          <h2>Royal Vessels Incorporated</h2>
          <p>
            The music ministry of the Centre, comprising a core of very dedicated young men and
            ladies. The ministry seeks to:
          </p>
          <ul className="dp-bullet-list">
            <li>Bring the congregation into God's Presence</li>
            <li>Bring the Presence of God to the members in heartfelt and Spirit-inspired Praise, Worship and other ministrations</li>
          </ul>
          <FlatList leaders={MUSIC_LEADERS} />
        </div>
        <div className="dp-section-img">
          <img src={imgMusic} alt="Royal Vessels Music Ministry" />
        </div>
      </section>

      {/* ── Prayer Force + Medical Outreach ── */}
      <div id="prayer-force" className="dp-unified" style={{ backgroundImage: `url(${imgPrayer})` }}>
        <div className="dp-unified-overlay" />
        <div className="dp-unified-inner">
          <div id="medical" className="dp-unified-col">
            <span className="dp-tag light">Department</span>
            <h2>Prayer Force</h2>
            <p>
              The intercessory ministry of the church. The Prayer Force exists for all believers
              who want to stand in partnership with Jesus Christ in His present-day ministry as an
              intercessor. You are encouraged to join us during our meetings as would be advertised.
            </p>
            <SingleLeader name="Eld. Kwasi Appiagyei-Asiamah" role="Leader" light />
          </div>
          <div className="dp-unified-divider" />
          <div className="dp-unified-col">
            <span className="dp-tag light">Department</span>
            <h2>Medical Outreach Team</h2>
            <p>
              Comprises members with professional training in health and allied fields, dedicated
              to providing quality health care for the needy and underprivileged. The team also
              undertakes health education and screening exercises for various diseases.
            </p>
            <SingleLeader name="Eld. Dr. Richard D'Almeida" role="Team Leader" light />
          </div>
        </div>
      </div>

      {/* ── Prisons Ministry ── */}
      <section id="prisons" className="dp-section dp-section-light">
        <div className="dp-section-img">
          <img src={imgPrisons} alt="Prisons Ministry" />
        </div>
        <div className="dp-section-body">
          <span className="dp-tag">Department</span>
          <h2>Prisons Ministry</h2>
          <p>
            Responsible for the propagation of the Gospel to brothers and sisters in prisons and
            other correctional centres. They also minister to the spiritual and counselling needs
            of street people, head porters, delinquent and other social misfits.
          </p>
          <SingleLeader name="Deac. Peter Akyea" role="Leader" />
        </div>
      </section>

      {/* ── Follow-up Team ── */}
      <section id="follow-up" className="dp-section dp-section-dark">
        <div className="dp-section-body">
          <span className="dp-tag light">Department</span>
          <h2>Follow-up Team</h2>
          <p>
            Receives all visitors to the Centre and ensures they are taken through the church's
            orientation manual to enable new members comfortably settle in. The team also
            co-ordinates water baptism of new converts, discipleship training, and all other
            aspects of follow-up.
          </p>
          <FlatList leaders={FOLLOWUP_LEADERS} />
        </div>
        <div className="dp-section-img">
          <img src={imgFollowup} alt="Follow-up Team" />
        </div>
      </section>

      {/* ── Counselling Team ── */}
      <section id="counselling" className="dp-section dp-section-light">
        <div className="dp-section-img">
          <img src={imgCounsel} alt="Counselling Team" />
        </div>
        <div className="dp-section-body">
          <span className="dp-tag">Department</span>
          <h2>Counselling Team</h2>
          <p>
            Committed professional and experienced counsellors dealing with psychological,
            emotional, academic, spiritual, medical, legal challenges — including career
            counselling, demonic attacks, post-marital counselling, and post-traumatic stress.
          </p>
          <p>
            The team also administers the <strong>Window of Hope Ministry</strong>, which
            develops and implements strategies for ministering to widows and widowers towards
            restoration of their self-worth and esteem.
          </p>
          <FlatList leaders={COUNSEL_LEADERS} />
        </div>
      </section>

      {/* ── Other Committees ── */}
      <section id="other-committees" className="dp-other">
        <div className="dp-other-left">
          <span className="dp-tag light">Overview</span>
          <h2>Other Functional<br />Committees</h2>
          <p>
            The Centre operates a wide range of committees ensuring every aspect of church life
            is well-managed and purposefully directed.
          </p>
          <div className="dp-other-img">
            <img src={imgOther} alt="Church committees" />
          </div>
        </div>
        <div className="dp-other-grid">
          {OTHER_COMMITTEES.map((c, i) => (
            <div className="dp-committee-row" key={c}>
              <span className="dp-row-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="dp-row-label">{c}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
