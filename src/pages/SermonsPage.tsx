import { useEffect, useState, useRef } from 'react'
import axios from 'axios'
import { Church, BookOpen, Flame, Music2, Cross, Globe2, Users, ChevronLeft, ChevronRight } from 'lucide-react'
import Navbar from '../components/Navbar'
import './SermonsPage.css'

import heroImg0 from '../assets/photos/IMG_9816.jpg'
import heroImg1 from '../assets/photos/IMG_0178-scaled.jpg'
import heroImg2 from '../assets/photos/IMG_0573-scaled.jpg'
import heroImg3 from '../assets/photos/IMG_0611-scaled.jpg'
import heroImg4 from '../assets/photos/P13.jpg'

const HERO_IMAGES = [heroImg0, heroImg1, heroImg2, heroImg3, heroImg4]

const API_KEY    = import.meta.env.VITE_YOUTUBE_API_KEY || ''
const CHANNEL_ID = 'UCvQgltwH_6jw7Lr7gyg1eLQ'

interface Video {
  id: string
  title: string
  thumbnail: string
  publishedAt: string
  description: string
}

const GENRES = [
  { icon: Church,   label: 'Sunday Service' },
  { icon: BookOpen, label: 'Bible Study' },
  { icon: Flame,    label: 'Revival' },
  { icon: Music2,   label: 'Worship' },
  { icon: Cross,    label: 'Prayer' },
  { icon: Globe2,   label: 'Outreach' },
  { icon: Users,    label: 'Family' },
]

function PlayIcon() {
  return (
    <svg width="18" height="18" fill="white" viewBox="0 0 24 24">
      <polygon points="5,3 19,12 5,21" />
    </svg>
  )
}

function SkeletonRow() {
  return (
    <div className="sk-row">
      {Array.from({ length: 7 }).map((_, i) => (
        <div className="sk-card" key={i}>
          <div className="sk-thumb" />
          <div className="sk-line" />
        </div>
      ))}
    </div>
  )
}

const PAGE_SIZE = 20

export default function SermonsPage() {
  const [videos, setVideos]   = useState<Video[]>([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<Video | null>(null)
  const [heroIdx, setHeroIdx]   = useState(0)
  const [page, setPage]         = useState(1)
  const nextTokenRef = useRef('')
  const loadingRef   = useRef(false)
  const trendRef     = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!API_KEY) return
    const playlistId = CHANNEL_ID.replace(/^UC/, 'UU')

    const mapItems = (items: any[]): Video[] =>
      items
        .filter((item: any) => item.snippet.resourceId?.videoId)
        .map((item: any) => ({
          id:          item.snippet.resourceId.videoId,
          title:       item.snippet.title,
          thumbnail:   item.snippet.thumbnails.maxres?.url ||
                       item.snippet.thumbnails.high?.url ||
                       item.snippet.thumbnails.default?.url || '',
          publishedAt: item.snippet.publishedAt,
          description: item.snippet.description,
        }))

    const params = (token?: string) => ({
      key: API_KEY, playlistId,
      part: 'snippet', maxResults: 50,
      ...(token ? { pageToken: token } : {}),
    })

    // First page — show immediately
    axios.get('https://www.googleapis.com/youtube/v3/playlistItems', { params: params() })
      .then(res => {
        setVideos(mapItems(res.data.items))
        setLoading(false)

        // Background: fetch remaining pages and append
        const fetchRest = (token: string) => {
          if (!token) return
          axios.get('https://www.googleapis.com/youtube/v3/playlistItems', { params: params(token) })
            .then(r => {
              setVideos(prev => [...prev, ...mapItems(r.data.items)])
              fetchRest(r.data.nextPageToken || '')
            })
        }
        fetchRest(res.data.nextPageToken || '')
      })
      .catch(() => setLoading(false))
  }, [])

  // auto-cycle hero every 6s
  useEffect(() => {
    if (videos.length < 2) return
    const id = setInterval(() => setHeroIdx(i => (i + 1) % Math.min(5, videos.length)), 6000)
    return () => clearInterval(id)
  }, [videos])

  const scroll = (ref: React.RefObject<HTMLDivElement | null>, dir: number) => {
    if (ref.current) ref.current.scrollLeft += dir * 220
  }

  const fmt = (iso: string) =>
    new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

  const hero     = videos[heroIdx]
  const nowWatch = videos.slice(0, 4)
  const totalPages = Math.ceil(videos.length / PAGE_SIZE)
  const pageVideos = videos.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const goToPage = (p: number) => {
    setPage(p)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="sp-page">
      <Navbar />

      <div className="sp-body">

        {/* ── LEFT MAIN ── */}
        <div className="sp-main">

          {/* Hero Feature */}
          <div className="sp-hero">
            {loading ? (
              <div className="sp-hero-skeleton" />
            ) : hero ? (
              <>
                <img src={HERO_IMAGES[heroIdx % HERO_IMAGES.length]} alt={hero.title} className="sp-hero-img" />
                <div className="sp-hero-grad" />
                {/* dots */}
                <div className="sp-hero-dots">
                  {videos.slice(0, 5).map((_, i) => (
                    <button
                      key={i}
                      className={`sp-dot${i === heroIdx ? ' active' : ''}`}
                      onClick={() => setHeroIdx(i)}
                    />
                  ))}
                </div>
                <div className="sp-hero-info">
                  <p className="sp-hero-year">{new Date(hero.publishedAt).getFullYear()}</p>
                  <h2 className="sp-hero-title">{hero.title}</h2>

                </div>
                <button className="sp-hero-play" onClick={() => setSelected(hero)}>
                  <PlayIcon />
                </button>
              </>
            ) : null}
          </div>

          {/* Genre filters */}
          <div className="sp-genres">
            <span className="sp-genres-label">All<br />topics</span>
            <div className="sp-genres-list">
              {GENRES.map(({ icon: Icon, label }) => (
                <button key={label} className="sp-genre-btn">
                  <Icon size={14} strokeWidth={2} /> {label}
                </button>
              ))}
            </div>
          </div>

          {/* Latest Sermons Grid */}
          <div className="sp-section">
            <div className="sp-section-head">
              <h3>Latest Sermons</h3>
              {!loading && <span className="sp-count">{videos.length} videos</span>}
            </div>
            <div className="sp-grid">
              {loading
                ? Array.from({ length: PAGE_SIZE }).map((_, i) => (
                  <div className="sk-ls-card" key={i}>
                    <div className="sk-ls-thumb" />
                    <div className="sk-line" style={{ marginTop: 8 }} />
                    <div className="sk-line short" />
                  </div>
                ))
                : pageVideos.map(v => (
                  <div className="sp-ls-card" key={v.id} onClick={() => setSelected(v)}>
                    <div className="sp-ls-thumb">
                      <img src={v.thumbnail} alt={v.title} />
                      <div className="sp-card-hover"><PlayIcon /></div>
                    </div>
                    <p className="sp-card-meta">{fmt(v.publishedAt)}</p>
                    <p className="sp-card-title">{v.title}</p>
                  </div>
                ))
              }
            </div>

            {/* Pagination */}
            {!loading && totalPages > 1 && (
              <div className="sp-pagination">
                <button
                  className="sp-pg-btn"
                  onClick={() => goToPage(page - 1)}
                  disabled={page === 1}
                >
                  <ChevronLeft size={16} />
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter(p => p === 1 || p === totalPages || Math.abs(p - page) <= 2)
                  .reduce<(number | '...')[]>((acc, p, idx, arr) => {
                    if (idx > 0 && p - (arr[idx - 1] as number) > 1) acc.push('...')
                    acc.push(p)
                    return acc
                  }, [])
                  .map((p, i) =>
                    p === '...' ? (
                      <span key={`ellipsis-${i}`} className="sp-pg-ellipsis">…</span>
                    ) : (
                      <button
                        key={p}
                        className={`sp-pg-btn${p === page ? ' active' : ''}`}
                        onClick={() => goToPage(p as number)}
                      >
                        {p}
                      </button>
                    )
                  )
                }

                <button
                  className="sp-pg-btn"
                  onClick={() => goToPage(page + 1)}
                  disabled={page === totalPages}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </div>

        </div>

        {/* ── RIGHT SIDEBAR ── */}
        <div className="sp-sidebar">
          <h3 className="sp-sidebar-title">Now Watching</h3>
          <div className="sp-sidebar-list">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => (
                <div className="sp-sw-skeleton" key={i}>
                  <div className="sk-thumb small" />
                  <div style={{ flex: 1 }}><div className="sk-line" /><div className="sk-line short" /></div>
                </div>
              ))
              : nowWatch.map((v, i) => (
                <div className="sp-sw-item" key={v.id} onClick={() => setSelected(v)}>
                  <div className="sp-sw-thumb">
                    <img src={v.thumbnail} alt={v.title} />
                    <div className="sp-sw-play"><PlayIcon /></div>
                    <span className="sp-sw-count">{(i + 1) * 87}</span>
                  </div>
                  <div className="sp-sw-info">
                    <p className="sp-sw-title">{v.title}</p>
                    <p className="sp-sw-date">{fmt(v.publishedAt)}</p>
                  </div>
                </div>
              ))
            }
          </div>
        </div>

      </div>

      {/* ── VIDEO MODAL ── */}
      {selected && (
        <div className="sp-modal" onClick={() => setSelected(null)}>
          <div className="sp-modal-inner" onClick={e => e.stopPropagation()}>
            <button className="sp-modal-close" onClick={() => setSelected(null)}>✕</button>
            <div className="sp-embed">
              <iframe
                src={`https://www.youtube.com/embed/${selected.id}?autoplay=1`}
                title={selected.title}
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
            </div>
            <div className="sp-modal-info">
              <h3>{selected.title}</h3>
              <p>{fmt(selected.publishedAt)}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
