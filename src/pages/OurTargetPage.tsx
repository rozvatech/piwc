import Navbar from '../components/Navbar'
import './OurTargetPage.css'
import img1 from '../assets/photos/P13.jpg'

const PARAGRAPHS = [
  {
    heading: 'A Church That Has Achieved Much',
    body: 'The Church of Pentecost has achieved so much over the past years. It is the single largest Protestant church in Ghana today with branches in over ninety (90) nations worldwide as at 2016. This is no mean achievement in view of the fact that this church has only officially existed for some sixty-three (63) years.',
  },
  {
    heading: 'The Challenge of a Changing World',
    body: 'With the changing world and the evolving generation, it has become clear that our church may decline in the future if she does not adopt a different approach to attracting certain groups of people in the society.',
  },
  {
    heading: 'Together We Accomplish More',
    body: 'Human beings are so different and it is difficult for any single church to possibly reach out to everyone. That is the reason why we need all kinds of church groups and approaches to the work of evangelism. Together, we can accomplish what no single congregation, strategy or style can accomplish by itself.',
  },
  {
    heading: 'Infinite Variety, One Message',
    body: 'God created an infinite variety of people with different interests, preferences, backgrounds and personalities. To reach and retain all these people for Christ, we require a variety of styles of evangelism and groups. The message must remain the same, but the methods and style of communicating it will vary greatly.',
  },
  {
    heading: 'Why PIWC Was Established',
    body: 'It is in furtherance of this that the Pentecost International Worship Centre (PIWC) was established to reach people who by training and orientation do not feel comfortable with the traditional way of worship which focuses on the use of the vernacular amongst others.',
  },
]

const STATS = [
  { num: '90+',  label: 'Nations Worldwide' },
  { num: '63+',  label: 'Years of Ministry'  },
  { num: '3',    label: 'Languages at PIWC-Atomic' },
  { num: '∞',    label: 'Varieties of People to Reach' },
]

export default function OurTargetPage() {
  return (
    <div className="ot-page">
      <Navbar />

      {/* Hero */}
      <div className="ot-hero">
        <div className="ot-hero-inner">
          <span className="ot-eyebrow">About Us</span>
          <h1 className="ot-hero-title">
            <span className="ot-title-thin">Who Is</span><br />
            Our Target
          </h1>
          <div className="ot-hero-rule" />
          <p className="ot-hero-sub">
            Reaching every person — regardless of background, culture or language.
          </p>
        </div>
        <div className="ot-hero-stats">
          {STATS.map((s, i) => (
            <div className="ot-stat" key={i}>
              <span className="ot-stat-num">{s.num}</span>
              <span className="ot-stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div className="ot-body">

        {/* First two paragraphs + image */}
        <div className="ot-top-grid">
          <div className="ot-prose-col">
            {PARAGRAPHS.slice(0, 2).map(p => (
              <div className="ot-prose-block" key={p.heading}>
                <h3>{p.heading}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
          <div className="ot-img-col">
            <img src={img1} alt="PIWC Atomic congregation" />
            <div className="ot-img-overlay" />
          </div>
        </div>

        {/* Middle paragraph — full width accent */}
        <div className="ot-accent-block">
          <div className="ot-accent-inner">
            <span className="ot-accent-num">03</span>
            <div>
              <h3>{PARAGRAPHS[2].heading}</h3>
              <p>{PARAGRAPHS[2].body}</p>
            </div>
          </div>
        </div>

        {/* Last two paragraphs */}
        <div className="ot-bottom-grid">
          {PARAGRAPHS.slice(3).map(p => (
            <div className="ot-prose-block" key={p.heading}>
              <h3>{p.heading}</h3>
              <p>{p.body}</p>
            </div>
          ))}
        </div>

        {/* Closing quote */}
        <div className="ot-closing">
          <div className="ot-closing-inner">
            <span className="ot-closing-mark">"</span>
            <blockquote>
              The PIWC is a church that is not burdened by anything but Christianity, radical
              enough to get back to the New Testament and courageous enough to apply it in
              practice in our contemporary world.
            </blockquote>
          </div>
        </div>

      </div>
    </div>
  )
}
