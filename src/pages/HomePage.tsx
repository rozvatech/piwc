import img1  from '../assets/photos/hero.jpg'
import img2  from '../assets/photos/IMG_0178-scaled.jpg'
import img3  from '../assets/photos/IMG_0573-scaled.jpg'
import img4  from '../assets/photos/IMG_0611-scaled.jpg'
import img5  from '../assets/photos/IMG_9816.jpg'
import img6  from '../assets/photos/P13.jpg'
import img7  from '../assets/photos/P15.jpg'

import Navbar from '../components/Navbar'
import { useCountdown } from '../hooks/useCountdown'
import './HomePage.css'

// Spread images across ministry cards cycling through all photos
const ministryImgs = [img2, img4, img1, img6, img3, img7, img5]

export default function HomePage() {
  const countdown = useCountdown()

  return (
    <div className="homepage">
      <Navbar />

      {/* Hero */}
      <section className="hero" style={{ backgroundImage: `url(${img1})` }}>
        <div className="hero-content">
        </div>
        <div className="hero-buttons">
          <a href="#" className="btn-primary">JOIN US THIS SUNDAY</a>
          <a href="#" className="btn-secondary">WATCH LIVE</a>
        </div>
        <div className="hero-service-card">
          <p className="service-time"><strong>9:00 AND 11:00AM</strong> <em>Join Us</em></p>
          <h2>SUNDAYS</h2>
          <p className="service-sub">On demand starting at 5:00 p.m.</p>
        </div>
      </section>

      {/* Action Bar */}
      <div className="action-bar">
        <a href="#" className="action-item">
          <span className="action-label">CHURCH SERVICE BOOKING</span>
          <span className="action-cta">click here to Book →</span>
        </a>
        <div className="action-div" />
        <a href="https://web.facebook.com/piwcatomicaccra" target="_blank" rel="noopener noreferrer" className="action-item">
          <span className="action-label">ONLINE CHURCH SERVICE</span>
          <span className="action-cta">click here to Watch →</span>
        </a>
        <div className="action-div" />
        <a href="#" className="action-item">
          <span className="action-label">MEMBERSHIP REGISTRATION</span>
          <span className="action-cta">click here to Register →</span>
        </a>
      </div>

      {/* Welcome Section */}
      <section className="welcome-section">
        <div className="welcome-img-top-left">
          <img src={img6} alt="PIWC Atomic Church" />
        </div>
        <div className="welcome-text">
          <h2 className="welcome-heading">
            <span className="welcome-gradient">WELCOME TO</span><br />
            PIWC ATOMIC<br />
            CHURCH
          </h2>
          <p className="welcome-body">
            We are a warm and welcoming community of believers committed to growing in
            faith, serving others, and sharing the love of Christ. Whether you're exploring faith
            for the first time or looking for a church to call home, we invite you to join us and
            experience the love and fellowship of our congregation.
          </p>
        </div>
        <div className="welcome-img-bottom-right">
          <span className="you-belong">You belong here.</span>
          <img src={img3} alt="Congregation worshipping" />
        </div>
      </section>

      {/* Sermons & News Section */}
      <section className="sermons-news-section">
        <div className="sermons-block">
          <h3 className="sermons-title">The Word Was God</h3>
          <div className="sermons-grid">
            <div className="sermon-card sermon-large" style={{ backgroundImage: `url(${img2})` }}>
              <div className="sermon-overlay" />
              <div className="sermon-info">
                <h4>Tongues Of Fire To Possess The Nations</h4>
                <span>🗓 October 11, 2021</span>
              </div>
            </div>
            <div className="sermon-col">
              <div className="sermon-card" style={{ backgroundImage: `url(${img4})` }}>
                <div className="sermon-overlay" style={{ background: 'rgba(60,90,60,0.7)' }} />
                <div className="sermon-info">
                  <h4>The Lord Who Turns Water Into Wine (And Wine Into Blood)</h4>
                  <span>🗓 October 3, 2021</span>
                </div>
              </div>
              <div className="sermon-card" style={{ backgroundImage: `url(${img5})` }}>
                <div className="sermon-overlay" style={{ background: 'rgba(80,60,100,0.7)' }} />
                <div className="sermon-info">
                  <h4>The Prophetic Nisan</h4>
                  <span>🗓 October 1, 2021</span>
                </div>
              </div>
            </div>
            <div className="sermon-col">
              <div className="sermon-card" style={{ backgroundImage: `url(${img7})` }}>
                <div className="sermon-overlay" style={{ background: 'rgba(60,80,100,0.7)' }} />
                <div className="sermon-info">
                  <h4>Behold, He Comes</h4>
                  <span>🗓 October 2, 2021</span>
                </div>
              </div>
              <div className="sermon-card" style={{ backgroundImage: `url(${img3})` }}>
                <div className="sermon-overlay" style={{ background: 'rgba(140,100,40,0.7)' }} />
                <div className="sermon-info">
                  <h4>Chosen To Possess The Nations</h4>
                  <span>🗓 September 5, 2021</span>
                </div>
              </div>
            </div>
            <div className="sermon-card sermon-peek" style={{ backgroundImage: `url(${img6})` }}>
              <div className="sermon-overlay" style={{ background: 'rgba(100,60,80,0.7)' }} />
              <div className="sermon-info">
                <h4>The Wisdom Of God Revealed — Emmanuel Agy</h4>
                <span>🗓 September 4, 2021</span>
              </div>
            </div>
          </div>
        </div>

        {/* News Block */}
        <div className="news-block">
          <div className="news-header">
            <span className="news-label">News</span>
            <div className="news-tabs">
              <button className="news-tab active">ALL</button>
              <button className="news-tab">CHURCH NEWS</button>
              <button className="news-tab">OTHER NEWS</button>
            </div>
          </div>
          <div className="news-grid">
            {[
              { img: img5, tag: 'CHURCH NEWS', title: 'Christians Urged To Support National Cathedral Project', date: 'September 6, 2021' },
              { img: img1, tag: 'CHURCH NEWS', title: 'The Pentecost International Worship Centre (PIWC) Atomic Has Dedicated Its Newly Constructed Mission House At Ashongman', date: 'August 2, 2021' },
              { img: img7, tag: 'OTHER NEWS', title: 'Use The Media To Advance The Course Of The Gospel – Chairman', date: 'August 2, 2021' },
              { img: img4, tag: 'OTHER NEWS', title: 'The Church Of Pentecost Elects Officers Through Online Voting', date: 'June 24, 2020' },
            ].map((item, i) => (
              <div className="news-card" key={i}>
                <div className="news-img" style={{ backgroundImage: `url(${item.img})` }}>
                  <span className={`news-tag ${item.tag === 'CHURCH NEWS' ? 'tag-church' : 'tag-other'}`}>{item.tag}</span>
                </div>
                <h5>{item.title}</h5>
                <span className="news-date">🔵 {item.date}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="who-section">
        <div className="who-top">
          <div className="who-img">
            <img src={img5} alt="Praying hands" />
          </div>
          <div className="who-content">
            <span className="who-badge">WHO WE ARE</span>
            <h2 className="who-heading">
              A CHRIST-CENTERED<br />
              COMMUNITY FOR<br />
              WORSHIP &amp; GROWTH
            </h2>
            <p className="who-body">
              PIWC Atomic is an independent, Christ-centered congregation dedicated
              to worship, spiritual growth, and serving our neighbors. We believe in
              creating a space where people can authentically encounter God, deepen
              their faith, and build meaningful relationships.
            </p>
            <a href="#" className="who-btn">ABOUT US</a>
          </div>
        </div>
        <div className="who-mvv">
          <div className="mvv-card">
            <h4>Our Mission</h4>
            <p>To share the love of Christ through worship, discipleship, and service.</p>
          </div>
          <div className="mvv-divider" />
          <div className="mvv-card">
            <h4>Our Vision</h4>
            <p>A thriving community transformed by faith, love, and action.</p>
          </div>
          <div className="mvv-divider" />
          <div className="mvv-card">
            <h4>Our Values</h4>
            <p>Faith, Community, Service, and Compassion.</p>
          </div>
          <p className="mvv-tagline">You're always welcome here.</p>
        </div>
      </section>

      {/* Scripture & Events Section */}
      <section className="scripture-events-section">
        <div className="scripture-banner">
          <div className="scripture-img" style={{ backgroundImage: `url(${img4})` }} />
          <div className="scripture-text">
            <blockquote>
              "TRUE WISDOM BEGINS WITH THE FEAR OF THE LORD;<br />
              <span className="scripture-highlight">SEEKING HIM BRINGS UNDERSTANDING."</span>
            </blockquote>
            <cite>— PROVERBS 9:10</cite>
          </div>
        </div>

        <div className="events-block">
          <div className="events-intro">
            <h2 className="events-heading">
              UPCOMING<br />
              <span className="events-highlight">EVENTS</span>
            </h2>
            <p className="events-sub">Join us for worship &amp; teaching</p>
            <a href="#" className="events-btn">VIEW ALL EVENTS</a>
          </div>
          <div className="events-grid">
            {[
              { img: img2, tag: 'BIBLE STUDIES',   title: 'Weekly Bible Study Group',    desc: "Dive deeper into God's Word with us! Join our weekly Bible study for meaningful discussions and spiritual growth." },
              { img: img6, tag: 'SMALL GROUPS',    title: 'Young Adults Connect',         desc: 'A space for young adults to gather, grow in faith, and build lasting friendships. Join us for discussions, worship and fun.' },
              { img: img3, tag: 'PRAYER MEETINGS', title: 'Midweek Prayer Gathering',    desc: "Recharge your spirit midweek with a time of prayer, reflection, and encouragement. Let's seek God together." },
            ].map((event, i) => (
              <div className="event-card" key={i}>
                <div className="event-img" style={{ backgroundImage: `url(${event.img})` }}>
                  <span className="event-tag">{event.tag}</span>
                </div>
                <p className="event-date">March 16 @ 8:00 am – 5:00 pm</p>
                <h4 className="event-title">{event.title}</h4>
                <p className="event-desc">{event.desc}</p>
                <a href="#" className="event-link">VIEW DETAILS ↗</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ministries Section */}
      <section className="ministries-section">
        <h2 className="ministries-heading">OUR MINISTRIES</h2>
        <div className="ministries-slider-wrapper">
          <button className="min-arrow min-arrow-left" onClick={() => {
            const el = document.querySelector('.ministries-track') as HTMLElement
            if (el) el.scrollLeft -= 320
          }}>&#8592;</button>

          <div className="ministries-track">
            {[
              { label: 'Worship Ministry' },
              { label: "Children's Ministry" },
              { label: 'Youth Ministry' },
              { label: 'Small Groups' },
              { label: 'Outreach & Missions' },
              { label: "Women's Ministry" },
              { label: "Men's Ministry" },
            ].map((m, i) => (
              <div
                className={`min-card${i === 2 ? ' min-card-active' : ''}`}
                key={i}
                style={{ backgroundImage: `url(${ministryImgs[i]})` }}
              >
                <div className="min-overlay" />
                <span className="min-label">{m.label}</span>
                <a href="#" className="min-learn">LEARN MORE ↗</a>
              </div>
            ))}
          </div>

          <button className="min-arrow min-arrow-right" onClick={() => {
            const el = document.querySelector('.ministries-track') as HTMLElement
            if (el) el.scrollLeft += 320
          }}>&#8594;</button>
        </div>
        <a href="#" className="ministries-all-btn">ALL MINISTRIES</a>
      </section>

      {/* Countdown Section */}
      <section className="countdown-section" style={{ backgroundImage: `url(${img7})` }}>
        <div className="countdown-overlay" />
        <div className="countdown-inner">
          <p className="countdown-subtitle">Don't miss the next service</p>
          <div className="countdown-timer">
            <div className="countdown-unit">
              <span className="countdown-num">{String(countdown.days).padStart(2, '0')}</span>
              <span className="countdown-label">DAYS</span>
            </div>
            <span className="countdown-sep">:</span>
            <div className="countdown-unit">
              <span className="countdown-num">{String(countdown.hrs).padStart(2, '0')}</span>
              <span className="countdown-label">HRS</span>
            </div>
            <span className="countdown-sep">:</span>
            <div className="countdown-unit">
              <span className="countdown-num">{String(countdown.mins).padStart(2, '0')}</span>
              <span className="countdown-label">MINS</span>
            </div>
            <span className="countdown-sep">:</span>
            <div className="countdown-unit">
              <span className="countdown-num">{String(countdown.secs).padStart(2, '0')}</span>
              <span className="countdown-label">SECS</span>
            </div>
          </div>
          <p className="countdown-tagline">Be the light.</p>
          <a href="#" className="countdown-btn">JOIN US THIS SUNDAY</a>
        </div>
        <div className="countdown-prayer">
          <div className="prayer-line" />
          <h2 className="prayer-heading">
            Do you Need Prayer?<br />
            We'll Pray For You!
          </h2>
          <a href="#" className="prayer-btn">PRAYER REQUEST</a>
        </div>
      </section>
    </div>
  )
}
