import Navbar from '../components/Navbar'
import './MissionVisionPage.css'
import img1 from '../assets/photos/IMG_0611-scaled.jpg'

const MISSION_POINTS = [
  'The building of a Christ-centred Church sound in biblical teaching.',
  'The provision of a healthy environment for spirit-filled worship, discipleship, fellowship and vibrant evangelism.',
  'The development of members who are committed to mentoring relationships that aim at impacting the next generations.',
]

const SCRIPTURES = [
  {
    text: 'Be strong and courageous, do not be afraid or tremble at them, for the LORD your God is the one who goes with you.',
    book: 'Deuteronomy', ref: '31:6',
  },
  {
    text: 'Let us not become weary in doing good, for at the proper time, we will reap a harvest if we do not give up.',
    book: 'Galatians', ref: '6:9',
  },
  {
    text: "Don't use foul or abusive language. Let everything you say be good and helpful, so that your words will be an encouragement to those who hear them.",
    book: 'Ephesians', ref: '4:29',
  },
]

export default function MissionVisionPage() {
  return (
    <div className="mv-page">
      <Navbar />

      {/* Hero — text only */}
      <div className="mv-hero">
        <div className="mv-hero-inner">
          <span className="mv-eyebrow">About Us</span>
          <h1 className="mv-hero-title">
            <span className="mv-title-thin">Mission &amp;</span><br />
            Vision
          </h1>
          <div className="mv-hero-rule" />
        </div>
      </div>

      {/* Mission + Image */}
      <div className="mv-mission-wrap">
        <div className="mv-mission-text">
          <span className="mv-section-tag">Mission Statement</span>
          <h2>Why We Exist</h2>
          <p className="mv-mission-lead">
            We exist to build a Pentecostal Church that accommodates cultural diversity through:
          </p>
          <ol className="mv-mission-list">
            {MISSION_POINTS.map((p, i) => (
              <li key={i}>
                <span className="mv-list-num">{String(i + 1).padStart(2, '0')}</span>
                <p>{p}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="mv-mission-img">
          <img src={img1} alt="PIWC Atomic congregation" />
          <div className="mv-img-caption">
            <span>"Building a Church that accommodates cultural diversity"</span>
          </div>
        </div>
      </div>

      {/* Scripture carousel */}
      <div className="mv-scriptures">
        <div className="mv-scriptures-inner">
          {SCRIPTURES.map((s, i) => (
            <div className="mv-scripture-card" key={i}>
              <span className="mv-scripture-open">"</span>
              <p className="mv-scripture-text">{s.text}</p>
              <div className="mv-scripture-ref">
                <span className="mv-scripture-book">{s.book}</span>
                <span className="mv-scripture-verse">{s.ref}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Vision Statement */}
      <div className="mv-vision">
        <div className="mv-vision-inner">
          <span className="mv-section-tag light">Vision Statement</span>
          <blockquote className="mv-vision-quote">
            "To be an excellent cross-cultural Pentecostal Church that impacts generations
            with holistic ministry"
          </blockquote>
          <div className="mv-vision-pillars">
            <div className="mv-pillar">
              <span className="mv-pillar-icon">✝</span>
              <span>Cross-Cultural</span>
            </div>
            <div className="mv-pillar-div" />
            <div className="mv-pillar">
              <span className="mv-pillar-icon">⭐</span>
              <span>Excellence</span>
            </div>
            <div className="mv-pillar-div" />
            <div className="mv-pillar">
              <span className="mv-pillar-icon">🔥</span>
              <span>Pentecostal</span>
            </div>
            <div className="mv-pillar-div" />
            <div className="mv-pillar">
              <span className="mv-pillar-icon">🌍</span>
              <span>Generational Impact</span>
            </div>
            <div className="mv-pillar-div" />
            <div className="mv-pillar">
              <span className="mv-pillar-icon">🤝</span>
              <span>Holistic Ministry</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
