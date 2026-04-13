import { useState } from 'react'
import { ChevronLeft, ChevronRight, ChevronRight as ChevronRightSm } from 'lucide-react'
import Navbar from '../components/Navbar'
import './NewsPage.css'

import img1 from '../assets/photos/IMG_9816.jpg'
import img2 from '../assets/photos/IMG_0178-scaled.jpg'
import img3 from '../assets/photos/IMG_0573-scaled.jpg'
import img4 from '../assets/photos/IMG_0611-scaled.jpg'
import img5 from '../assets/photos/P13.jpg'
import img6 from '../assets/photos/P15.jpg'
import img7 from '../assets/photos/piwc1.jpg'
import img8 from '../assets/photos/hero.jpg'

const TICKER_ITEMS = [
  'PIWC Atomic holds annual thanksgiving service with record attendance',
  'Youth ministry launches new discipleship programme for young adults',
  'Church dedicates newly constructed mission house at Ashongman',
  'Annual convention draws thousands of worshippers across the region',
]

const FEATURED = [
  {
    img: img1,
    source: 'PIWC Atomic',
    sourceColor: '#d4521a',
    time: '2 hours ago',
    title: 'Thousands gather as PIWC Atomic holds powerful annual thanksgiving service',
    excerpt: 'Members and guests from across the country converged on the PIWC Atomic auditorium for the annual thanksgiving service, which saw record attendance and powerful testimonies of God\'s faithfulness throughout the year.',
    date: 'Apr 06, 2025',
    category: 'Church News',
  },
  {
    img: img2,
    source: 'PIWC Atomic',
    sourceColor: '#d4521a',
    time: '1 hour ago',
    title: 'Youth ministry launches new discipleship programme',
    category: 'Youth',
    readTime: '3 min read',
  },
  {
    img: img3,
    source: 'PIWC Atomic',
    sourceColor: '#d4521a',
    time: '3 hours ago',
    title: 'Women\'s ministry holds empowerment seminar for members',
    category: 'Ministry',
    readTime: '4 min read',
  },
  {
    img: img4,
    source: 'PIWC Atomic',
    sourceColor: '#d4521a',
    time: '5 hours ago',
    title: 'Church dedicates newly constructed mission house at Ashongman',
    category: 'Church News',
    readTime: '2 min read',
  },
  {
    img: img5,
    source: 'PIWC Atomic',
    sourceColor: '#d4521a',
    time: '6 hours ago',
    title: 'Annual convention draws thousands of worshippers across the region',
    category: 'Events',
    readTime: '5 min read',
  },
]

const LATEST = [
  {
    img: img6,
    source: 'PIWC Atomic',
    time: '10 hours ago',
    title: 'Sunday service message: Walking in the fullness of God\'s purpose',
    excerpt: 'The senior pastor delivered a powerful message on purpose and destiny, drawing from the book of Jeremiah and challenging members to pursue God\'s plan for their lives with boldness and faith.',
    category: 'Sermon',
    readTime: '1 min read',
  },
  {
    img: img7,
    source: 'PIWC Atomic',
    time: '10 hours ago',
    title: 'Men\'s fellowship holds quarterly prayer and fasting programme',
    excerpt: 'The men\'s ministry gathered for their quarterly prayer and fasting programme, interceding for the nation, families, and the growth of the church. The event was marked by deep worship and powerful testimonies.',
    category: 'Ministry',
    readTime: '1 min read',
  },
  {
    img: img8,
    source: 'PIWC Atomic',
    time: '10 hours ago',
    title: 'Children\'s ministry graduation ceremony celebrates young believers',
    excerpt: 'The children\'s ministry held a colourful graduation ceremony for children who completed the year\'s discipleship programme. Parents and church leaders gathered to celebrate the milestone with the young ones.',
    category: 'Children',
    readTime: '1 min read',
  },
]

export default function NewsPage() {
  const [featuredIdx, setFeaturedIdx] = useState(0)
  const featured = FEATURED[featuredIdx]

  const prev = () => setFeaturedIdx(i => (i - 1 + FEATURED.length) % FEATURED.length)
  const next = () => setFeaturedIdx(i => (i + 1) % FEATURED.length)

  return (
    <div className="np-page">
      <Navbar />

      {/* Ticker */}
      <div className="np-ticker">
        <span className="np-ticker-label">News Update:</span>
        <div className="np-ticker-track">
          <div className="np-ticker-inner">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
              <span key={i} className="np-ticker-item">
                {item} <span className="np-ticker-dot">●</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Hero + Sidebar */}
      <div className="np-body">
        <div className="np-hero-wrap">
          <div className="np-hero" style={{ backgroundImage: `url(${featured.img})` }}>
            <div className="np-hero-overlay" />
            <div className="np-hero-content">
              <div className="np-hero-source">
                <span className="np-source-dot" style={{ background: featured.sourceColor }} />
                <span className="np-source-name">{featured.source}</span>
                <span className="np-source-time">· {featured.time}</span>
              </div>
              <h1 className="np-hero-title">{featured.title}</h1>
              <p className="np-hero-excerpt">{featured.excerpt} <a href="#" className="np-read-more">Read More</a></p>
              <div className="np-hero-footer">
                <span className="np-hero-date">{featured.date}</span>
                <div className="np-hero-arrows">
                  <button onClick={prev}><ChevronLeft size={16} /></button>
                  <button onClick={next}><ChevronRight size={16} /></button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar list */}
        <div className="np-sidebar">
          {FEATURED.slice(1).map((item, i) => (
            <div
              key={i}
              className="np-side-item"
              onClick={() => setFeaturedIdx(i + 1)}
            >
              <div className="np-side-thumb">
                <img src={item.img} alt={item.title} />
              </div>
              <div className="np-side-info">
                <div className="np-side-meta">
                  <span className="np-source-dot" style={{ background: item.sourceColor }} />
                  <span className="np-side-source">{item.source}</span>
                  <span className="np-side-time">· {item.time}</span>
                </div>
                <p className="np-side-title">{item.title}</p>
                <div className="np-side-bottom">
                  <span className="np-side-cat">{item.category}</span>
                  <span className="np-side-read">· {item.readTime}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Latest News */}
      <div className="np-latest">
        <div className="np-latest-head">
          <h2>Latest News</h2>
          <a href="#" className="np-see-all">See all <ChevronRightSm size={14} /></a>
        </div>
        <div className="np-latest-grid">
          {LATEST.map((item, i) => (
            <div className="np-latest-card" key={i}>
              <div className="np-latest-img">
                <img src={item.img} alt={item.title} />
              </div>
              <div className="np-latest-meta">
                <span className="np-source-dot" style={{ background: '#d4521a' }} />
                <span className="np-latest-source">{item.source}</span>
                <span className="np-latest-time">· {item.time}</span>
              </div>
              <h3 className="np-latest-title">{item.title}</h3>
              <p className="np-latest-excerpt">{item.excerpt}</p>
              <div className="np-latest-footer">
                <span className="np-latest-cat">{item.category}</span>
                <span className="np-latest-read">· {item.readTime}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
