import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Play, Heart, ChevronDown, Instagram } from 'lucide-react'
import { storyVideos } from '../data/storyVideos'
import hero from '../assets/hero.webp'

export default function OurStory() {
  const [activeTab, setActiveTab] = useState('instagram')
  const [visibleCount, setVisibleCount] = useState(8)
  const [activeVideo, setActiveVideo] = useState(null)

  const filtered =
    activeTab === 'all'
      ? storyVideos
      : storyVideos.filter((v) => v.type === activeTab)

  const visibleVideos = filtered.slice(0, visibleCount)

  // Convert YouTube URL to embed URL
  const getEmbedUrl = (url) => {
    if (!url) return ''
    const reg = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
    const match = url.match(reg)
    return match && match[2].length === 11
      ? `https://www.youtube.com/embed/${match[2]}?autoplay=1`
      : url
  }

  return (
    <div className="bg-ivory text-stone-800">
      {/* ===== HERO BANNER ===== */}
      <section className="relative overflow-hidden border-b border-gold/40 bg-gradient-to-r from-[#FDF6EA] via-[#FFFDF7] to-[#FDF6EA] py-10">
        <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 lg:grid-cols-[1fr_1.5fr_1fr]">
          {/* Left pet image */}
          <div className="hidden justify-center lg:flex">
            <img
              src={hero}
              alt="Happy pets"
              className="max-h-56 w-auto rounded-3xl object-contain drop-shadow"
            />
          </div>

          {/* Center title */}
          <div className="text-center">
            <p className="flex items-center justify-center gap-2 text-lg font-bold tracking-widest text-gold">
              🐾 OUR STORY 🐾
            </p>
            <h1 className="mt-2 text-4xl font-bold text-maroon sm:text-5xl">
              Every Pet Has a{' '}
              <span className="font-serif italic text-gold">Story</span>
            </h1>
            <p className="mt-3 text-base text-stone-700 sm:text-lg">
              Watch our journey, happy pets, and heartwarming moments at Elite Pet Care India!
            </p>

            {/* Tabs */}
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                onClick={() => {
                  setActiveTab('instagram')
                  setVisibleCount(8)
                }}
                className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition ${
                  activeTab === 'instagram'
                    ? 'bg-maroon text-white shadow'
                    : 'border border-gold bg-white text-maroon hover:bg-gold/10'
                }`}
              >
                <Instagram size={16} /> Instagram Reels
              </button>

              <button
                onClick={() => {
                  setActiveTab('youtube')
                  setVisibleCount(8)
                }}
                className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition ${
                  activeTab === 'youtube'
                    ? 'bg-maroon text-white shadow'
                    : 'border border-gold bg-white text-maroon hover:bg-gold/10'
                }`}
              >
                ▶ YouTube Videos
              </button>
            </div>
          </div>

          {/* Right quote */}
          <div className="hidden text-center lg:block">
            <p className="font-serif text-2xl italic text-stone-700">
              Pets make
              <br />
              <span className="text-3xl font-bold text-maroon">life better</span>
            </p>
          </div>
        </div>
      </section>

      {/* ===== VIDEO GRID ===== */}
      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {visibleVideos.map((v) => (
            <div
              key={v.id}
              onClick={() => setActiveVideo(v)}
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-gold/50 bg-black shadow-md transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="aspect-[9/14] w-full overflow-hidden">
                <img
                  src={v.thumbnail}
                  alt={v.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              {/* Top platform badge */}
              <span className="absolute right-2 top-2 rounded-full bg-black/60 p-1.5 text-white">
                {v.type === 'youtube' ? (
                  <span className="text-xs font-bold text-red-500">▶</span>
                ) : (
                  <Instagram size={14} />
                )}
              </span>

              {/* Center play icon */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition group-hover:bg-black/40">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-black/60 text-white shadow-lg transition group-hover:scale-110">
                  <Play size={22} fill="currentColor" className="ml-0.5" />
                </div>
              </div>

              {/* Bottom overlay text & views */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-3 text-white">
                <p className="text-center font-serif text-base italic leading-tight drop-shadow">
                  {v.title}
                </p>
                <div className="mt-1 flex items-center justify-between text-xs text-stone-200">
                  <span>▶ {v.views || '10K'}</span>
                  <Heart size={14} className="text-white/80" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        {visibleCount < filtered.length && (
          <div className="mt-8 text-center">
            <button
              onClick={() => setVisibleCount((c) => c + 6)}
              className="inline-flex items-center gap-2 rounded-full bg-maroon px-7 py-2.5 text-sm font-semibold text-white shadow transition hover:opacity-90"
            >
              Load More <ChevronDown size={16} />
            </button>
          </div>
        )}

        {/* Back to Home */}
        <div className="mt-10 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-gold bg-white px-6 py-2.5 text-sm font-semibold text-maroon shadow-sm transition hover:bg-gold/10"
          >
            <ArrowLeft size={16} /> Back to Home
          </Link>
        </div>
      </section>

      {/* ===== VIDEO MODAL ===== */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-black shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={() => setActiveVideo(null)}
              className="absolute right-3 top-3 z-10 rounded-full bg-black/70 px-3 py-1 text-sm text-white hover:bg-black"
            >
              ✕ Close
            </button>

            {/* Video player */}
            {activeVideo.type === 'youtube' ? (
              <div className="aspect-video w-full">
                <iframe
                  src={getEmbedUrl(activeVideo.url)}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            ) : activeVideo.videoUrl ? (
              <video
                src={activeVideo.videoUrl}
                poster={activeVideo.thumbnail}
                autoPlay
                controls
                playsInline
                className="max-h-[80vh] w-full object-contain"
              />
            ) : (
              <div className="flex justify-center bg-white p-2">
                <iframe
                  src={`${activeVideo.url.replace(/\/$/, '')}/embed`}
                  title={activeVideo.title}
                  className="h-[75vh] w-full max-w-[420px] border-0"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            )}

            {/* Caption */}
            <div className="bg-stone-900 p-4 text-center text-white">
              <h3 className="text-lg font-bold text-gold">{activeVideo.title}</h3>
              <p className="text-sm text-stone-300">{activeVideo.subtitle}</p>
              <a
                href={activeVideo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-xs text-gold underline"
              >
                Open on {activeVideo.type === 'youtube' ? 'YouTube' : 'Instagram'}
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}