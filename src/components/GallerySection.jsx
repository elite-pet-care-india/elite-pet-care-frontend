import { useState, useEffect } from 'react'
import { X, ZoomIn, ZoomOut, PawPrint } from 'lucide-react'

const galleryFiles = import.meta.glob('../assets/gallery/*.{jpeg,jpg,png,webp}', {
  eager: true,
  import: 'default',
})

const mixOrder = [
  'image1', 'galary1', 'image2', 'galary2',
  'image3', 'galary3', 'image6', 'galary4',
  'image8', 'galary5', 'image10', 'galary6',
  'galary7', 'galary8',
]

const images = Object.entries(galleryFiles)
  .map(([path, src]) => ({
    src,
    name: path.split('/').pop().split('.')[0],
  }))
  .sort((a, b) => {
    const ia = mixOrder.indexOf(a.name)
    const ib = mixOrder.indexOf(b.name)
    if (ia === -1 && ib === -1) return a.name.localeCompare(b.name)
    if (ia === -1) return 1
    if (ib === -1) return -1
    return ia - ib
  })

export default function GallerySection({ limit = null, showButton = true }) {
  const [activeIndex, setActiveIndex] = useState(null)
  const [zoomLevel, setZoomLevel] = useState(1)

  const shownImages = limit ? images.slice(0, limit) : images

  const openLightbox = (idx) => {
    setActiveIndex(idx)
    setZoomLevel(1)
  }

  const closeLightbox = () => {
    setActiveIndex(null)
    setZoomLevel(1)
  }

  useEffect(() => {
    if (activeIndex === null) return
    const handleKey = (e) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowRight') setActiveIndex((i) => (i + 1) % shownImages.length)
      if (e.key === 'ArrowLeft')
        setActiveIndex((i) => (i - 1 + shownImages.length) % shownImages.length)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [activeIndex, shownImages.length])

  return (
    <>
      {/* Gallery Section */}
      <section aria-labelledby="gallery-title" className="relative py-12">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <PawPrint size={40} className="mx-auto text-gold" />
          <h2
            id="gallery-title"
            className="flex items-center justify-center gap-4 text-4xl before:hidden before:w-32 before:border-t-2 before:border-gold after:hidden after:w-32 after:border-t-2 after:border-gold sm:before:block sm:after:block"
          >
            Our Happy Pet Gallery
          </h2>
          <p className="mt-1 text-2xl italic text-maroon">
            Moments of love, care & happiness at Elite Pet Care India
          </p>

          {/* Gallery Grid */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {shownImages.map((img, i) => (
              <button
                key={img.name}
                type="button"
                onClick={() => openLightbox(i)}
                className="group relative aspect-square overflow-hidden rounded-2xl border-2 border-gold/60 bg-[#FFF8ED] shadow-sm focus:outline-none"
              >
                <img
                  src={img.src}
                  alt={`Gallery ${i + 1}`}
                  loading="lazy"
                  className="gallery-zoom h-full w-full object-cover transition-transform duration-500"
                  style={{ animationDelay: `${(i % 4) * 1.5}s` }}
                />
                <span className="absolute inset-0 flex items-center justify-center bg-maroon/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <ZoomIn size={32} className="text-white drop-shadow" />
                </span>
              </button>
            ))}
          </div>

          {showButton && (
            <div className="mt-8">
              <a href="/gallery" className="btn inline-flex items-center gap-2">
                View Full Gallery
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal - ONLY renders when an image is clicked */}
      {activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/90 p-4"
          onClick={closeLightbox}
        >
          <div
            className="absolute right-4 top-4 flex items-center gap-3 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomLevel((z) => Math.min(3, +(z + 0.25).toFixed(2)))}
              className="rounded-full bg-white/15 p-2 hover:bg-white/30"
              aria-label="Zoom In"
            >
              <ZoomIn size={22} />
            </button>
            <button
              type="button"
              onClick={() => setZoomLevel((z) => Math.max(0.75, +(z - 0.25).toFixed(2)))}
              className="rounded-full bg-white/15 p-2 hover:bg-white/30"
              aria-label="Zoom Out"
            >
              <ZoomOut size={22} />
            </button>
            <button
              type="button"
              onClick={closeLightbox}
              className="rounded-full bg-white/15 p-2 hover:bg-white/30"
              aria-label="Close"
            >
              <X size={22} />
            </button>
          </div>

          <div
            className="flex max-h-[85vh] max-w-full items-center justify-center overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={shownImages[activeIndex].src}
              alt={`Gallery ${activeIndex + 1}`}
              style={{ transform: `scale(${zoomLevel})` }}
              className="max-h-[85vh] max-w-full rounded-xl object-contain transition-transform duration-300"
            />
          </div>

          <p className="mt-3 text-sm text-white/80">
            Click outside to close · Use + / - to zoom
          </p>
        </div>
      )}
    </>
  )
}