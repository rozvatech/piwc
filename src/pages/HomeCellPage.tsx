import Navbar from '../components/Navbar'
import './HomeCellPage.css'

import img1 from '../assets/photos/IMG_9816.jpg'
import img2 from '../assets/photos/IMG_0573-scaled.jpg'
import img3 from '../assets/photos/P13.jpg'
import img4 from '../assets/photos/IMG_0178-scaled.jpg'

const COMMITTEE = [
  { name: 'Eld. Kofi Antwi Peasah',   role: 'Chairman',   service: 'English Service' },
  { name: 'Bro. Francis Krah Takyi',  role: 'Secretary',  service: 'English Service' },
  { name: 'Eld. Augustine Sarpong',   role: 'Member',     service: 'English Service' },
  { name: 'Eld. Charles Ohene Oti',   role: 'Member',     service: 'Akan Service'    },
  { name: 'Dcns. Philomena Sam',      role: 'Member',     service: 'English Service' },
  { name: 'Dcn. Dr. Johnson Yeboah',  role: 'Member',     service: 'English Service' },
  { name: 'Dcns. Auswell Nyarko',     role: 'Member',     service: 'Akan Service'    },
]

const HIGHLIGHTS = [
  { number: '52',    label: 'Active Home Cells' },
  { number: '15',    label: 'Members Per Cell' },
  { number: 'Weekly', label: 'Cell Meetings' },
  { number: '7',     label: 'Oversight Members' },
]

export default function HomeCellPage() {
  return (
    <div className="hc-page">
      <Navbar />

      {/* Hero */}
      <div className="hc-hero" style={{ backgroundImage: `url(${img1})` }}>
        <div className="hc-hero-overlay" />
        <div className="hc-hero-content">
          <span className="hc-hero-eyebrow">Cell Activities</span>
          <h1 className="hc-hero-title">Home Cell<br />System</h1>
          <div className="hc-hero-rule" />
        </div>
      </div>

      {/* Scripture Banner */}
      <div className="hc-scripture">
        <div className="hc-scripture-inner">
          <span className="hc-quote-mark">"</span>
          <p>
            They joined with the other believers and devoted themselves to the apostles' teachings
            and fellowship, sharing in the Lord's Supper and in prayer… They worshipped together
            at the Temple each day, met in homes for the Lord's Supper, and shared their meals
            with great joy and generosity – all the while praising God and enjoying the goodwill
            of all the people. And each day the Lord added to their group those who were being saved.
          </p>
          <cite>— Acts 2:42, 44–47</cite>
        </div>
      </div>

      {/* Stats */}
      <div className="hc-stats">
        {HIGHLIGHTS.map(h => (
          <div className="hc-stat" key={h.label}>
            <span className="hc-stat-num">{h.number}</span>
            <span className="hc-stat-label">{h.label}</span>
          </div>
        ))}
      </div>

      {/* About Section */}
      <div className="hc-about">
        <div className="hc-about-text">
          <span className="hc-section-tag">About the System</span>
          <h2>A City-Wide Network<br />of Fellowship</h2>
          <p>
            The Home Cells system has been an integral part of the activities of PIWC for a number
            of years. This is so because of the city-wide coverage of the Centre, with some members
            residing in areas such as Sakumono, Dansoman, Ashongman, Kasoa, Amasaman, Aburi, and
            many others.
          </p>
          <p>
            The Centre currently operates <strong>fifty-two Home Cells</strong> across the city of
            Accra. The operations of the cells are monitored directly by Zonal Elders and Leaders.
          </p>
        </div>
        <div className="hc-about-img">
          <img src={img2} alt="Home cell fellowship" />
        </div>
      </div>

      {/* How It Works */}
      <div className="hc-how">
        <div className="hc-how-img">
          <img src={img3} alt="Cell meeting" />
        </div>
        <div className="hc-how-text">
          <span className="hc-section-tag">How It Works</span>
          <h2>What Happens at<br />a Cell Meeting?</h2>
          <p>
            At the Cell level, members meet in fellowships of <strong>up to fifteen</strong> in
            homes of members. Cell meetings are held <strong>once a week on Sundays</strong>.
          </p>
          <ul className="hc-list">
            <li>
              <span className="hc-list-dot" />
              Bible Study discussions
            </li>
            <li>
              <span className="hc-list-dot" />
              Discipleship training
            </li>
            <li>
              <span className="hc-list-dot" />
              Exhortation &amp; sharing of life experiences
            </li>
            <li>
              <span className="hc-list-dot" />
              Corporate prayer
            </li>
            <li>
              <span className="hc-list-dot" />
              Welfare needs of members
            </li>
          </ul>
        </div>
      </div>

      {/* Vision Banner + Committee */}
      <div className="hc-vision" style={{ backgroundImage: `url(${img4})` }}>
        <div className="hc-vision-overlay" />
        <div className="hc-vision-body">
          <div className="hc-vision-inner">
            <span className="hc-section-tag light">Our Vision</span>
            <h2>
              Cells Functioning as<br />
              <span className="hc-vision-highlight">'Local Churches'</span>
            </h2>
            <p>
              It is the vision of the Oversight Committee that the cells would gradually be
              strengthened to enable them function effectively as local churches within their
              various areas of operation — winning souls for the Lord within their localities.
            </p>
          </div>

          <div className="hc-vision-committee">
            <span className="hc-section-tag light">Leadership</span>
            <h3>Oversight Committee</h3>
            <div className="hc-vc-list">
              {COMMITTEE.map(m => (
                <div className="hc-vc-item" key={m.name}>
                  <p className="hc-vc-name">{m.name}</p>
                  <p className="hc-vc-role">{m.role}</p>
                  <span className="hc-vc-service">{m.service}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
