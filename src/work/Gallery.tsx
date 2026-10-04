import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

export type GalleryImage = {
    src: string
    caption: string
}

const AUTOPLAY_MS = 4500
const LIGHTBOX_MS = 300

const glass = {
    background: 'rgba(0,0,0,0.45)',
    border: '1px solid rgba(255,255,255,0.3)',
    backdropFilter: 'blur(10px)',
}

const prefersReducedMotion = () =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function ArrowButton({ dir, onClick }: { dir: 'prev' | 'next'; onClick: () => void }) {
    return (
        <button
            type="button"
            onClick={(e) => {
                e.stopPropagation()
                onClick()
            }}
            aria-label={dir === 'prev' ? 'Previous image' : 'Next image'}
            className={`absolute top-1/2 -translate-y-1/2 ${dir === 'prev' ? 'left-3' : 'right-3'} w-11 h-11 rounded-full flex items-center justify-center text-lg text-white hover:bg-black/70 hover:scale-105 transition-all z-10 cursor-pointer`}
            style={glass}
        >
            <span aria-hidden="true">{dir === 'prev' ? '←' : '→'}</span>
        </button>
    )
}

export default function Gallery({ images }: { images: GalleryImage[] }) {
    const [index, setIndex] = useState(0)
    // 'closed' -> 'open' -> 'closing' -> 'closed'; 'closing' keeps it mounted while it animates out
    const [lightbox, setLightbox] = useState<'closed' | 'open' | 'closing'>('closed')
    const [playing, setPlaying] = useState(() => !prefersReducedMotion())
    const [hovered, setHovered] = useState(false)
    const [inView, setInView] = useState(false)
    // bumped on every manual navigation so the autoplay timer restarts from zero
    const [tick, setTick] = useState(0)

    const rootRef = useRef<HTMLDivElement>(null)
    const thumbsRef = useRef<HTMLDivElement>(null)
    const touchX = useRef<number | null>(null)
    const count = images.length

    const go = useCallback(
        (delta: number) => {
            setIndex((i) => (i + delta + count) % count)
            setTick((t) => t + 1)
        },
        [count],
    )
    const jump = (i: number) => {
        setIndex(i)
        setTick((t) => t + 1)
    }

    const openLightbox = () => setLightbox('open')
    const closeLightbox = useCallback(
        () => setLightbox((s) => (s === 'open' ? 'closing' : s)),
        [],
    )

    // finish the close animation, then unmount
    useEffect(() => {
        if (lightbox !== 'closing') return
        const t = window.setTimeout(() => setLightbox('closed'), LIGHTBOX_MS)
        return () => window.clearTimeout(t)
    }, [lightbox])

    const paused = !playing || hovered || !inView || lightbox !== 'closed' || count < 2

    // only autoplay while the gallery is on screen
    useEffect(() => {
        const el = rootRef.current
        if (!el) return
        const obs = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 })
        obs.observe(el)
        return () => obs.disconnect()
    }, [])

    // keyboard: arrows when the gallery is on screen or full screen, Escape closes
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (!inView && lightbox === 'closed') return
            if (e.key === 'ArrowLeft') go(-1)
            else if (e.key === 'ArrowRight') go(1)
            else if (e.key === 'Escape') closeLightbox()
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [go, closeLightbox, inView, lightbox])

    // lock page scroll while the lightbox is open
    useEffect(() => {
        if (lightbox === 'closed') return
        const prev = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        return () => {
            document.body.style.overflow = prev
        }
    }, [lightbox])

    // keep the active thumbnail centred — scrolls only the strip, never the page
    useEffect(() => {
        const strip = thumbsRef.current
        const thumb = strip?.children[index] as HTMLElement | undefined
        if (!strip || !thumb) return
        strip.scrollTo({
            left: thumb.offsetLeft - strip.clientWidth / 2 + thumb.clientWidth / 2,
            behavior: 'smooth',
        })
    }, [index])

    if (count === 0) return null
    const current = images[index]

    const swipe = {
        onTouchStart: (e: React.TouchEvent) => {
            touchX.current = e.touches[0].clientX
        },
        onTouchEnd: (e: React.TouchEvent) => {
            if (touchX.current === null) return
            const dx = e.changedTouches[0].clientX - touchX.current
            if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1)
            touchX.current = null
        },
    }

    const closing = lightbox === 'closing'

    return (
        <div ref={rootRef} className="mx-auto max-w-5xl text-white">
            <style>{`
                @keyframes gallery-progress { from { transform: scaleX(0) } to { transform: scaleX(1) } }
                @keyframes gallery-fade-in { from { opacity: 0 } to { opacity: 1 } }
                @keyframes gallery-fade-out { from { opacity: 1 } to { opacity: 0 } }
                @keyframes gallery-zoom-in { from { opacity: 0; transform: scale(0.9) } to { opacity: 1; transform: scale(1) } }
                @keyframes gallery-zoom-out { from { opacity: 1; transform: scale(1) } to { opacity: 0; transform: scale(0.9) } }
                @media (prefers-reduced-motion: reduce) {
                    .gallery-anim, .gallery-anim * { animation-duration: 1ms !important; transition-duration: 1ms !important; }
                }
            `}</style>

            {/* stage */}
            <div
                className="relative rounded-2xl overflow-hidden select-none"
                style={{
                    background: 'rgba(0,0,0,0.35)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    backdropFilter: 'blur(12px)',
                }}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                {...swipe}
            >
                <button
                    type="button"
                    onClick={openLightbox}
                    aria-label="View full screen"
                    className="block w-full h-[55vh] min-h-[280px] cursor-zoom-in"
                >
                    {images.map((img, i) => (
                        <img
                            key={img.src}
                            src={img.src}
                            alt={img.caption}
                            loading={i === 0 ? 'eager' : 'lazy'}
                            draggable={false}
                            className="absolute inset-0 w-full h-full object-contain p-4"
                            style={{
                                opacity: i === index ? 1 : 0,
                                transform: i === index ? 'scale(1)' : 'scale(1.04)',
                                transition: 'opacity 700ms ease, transform 1200ms ease',
                            }}
                        />
                    ))}
                </button>

                {count > 1 && (
                    <>
                        <ArrowButton dir="prev" onClick={() => go(-1)} />
                        <ArrowButton dir="next" onClick={() => go(1)} />
                    </>
                )}

                {/* autoplay: the bar fills over AUTOPLAY_MS and advances the slide when done,
                    so pausing (hover, off screen, full screen) resumes exactly where it stopped */}
                {count > 1 && (
                    <div className="absolute left-0 right-0 bottom-0 h-[3px]" style={{ background: 'rgba(255,255,255,0.08)' }}>
                        <div
                            key={`${index}-${tick}`}
                            className="h-full origin-left"
                            style={{
                                background: '#FFA500',
                                animation: playing ? `gallery-progress ${AUTOPLAY_MS}ms linear forwards` : 'none',
                                animationPlayState: paused ? 'paused' : 'running',
                                transform: playing ? undefined : 'scaleX(0)',
                            }}
                            onAnimationEnd={() => setIndex((i) => (i + 1) % count)}
                        />
                    </div>
                )}
            </div>

            {/* caption + controls */}
            <div className="flex items-center justify-between gap-4 mt-4 px-1">
                <p key={index} className="text-xs uppercase tracking-widest opacity-70" style={{ animation: 'gallery-fade-in 500ms ease' }}>
                    {current.caption}
                </p>
                <div className="flex items-center gap-3 shrink-0">
                    {count > 1 && (
                        <button
                            type="button"
                            onClick={() => setPlaying((p) => !p)}
                            aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
                            className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] text-white hover:bg-black/70 transition-all cursor-pointer"
                            style={glass}
                        >
                            <span aria-hidden="true">{playing ? '❚❚' : '▶'}</span>
                        </button>
                    )}
                    <p className="text-xs tracking-widest opacity-50" style={{ fontFamily: 'Anton, sans-serif' }}>
                        {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                    </p>
                </div>
            </div>

            {/* thumbnails */}
            {count > 1 && (
                <div ref={thumbsRef} className="flex gap-3 mt-4 overflow-x-auto pb-2 justify-center-safe">
                    {images.map((img, i) => (
                        <button
                            key={img.src}
                            type="button"
                            onClick={() => jump(i)}
                            aria-label={`Show image ${i + 1}: ${img.caption}`}
                            aria-current={i === index}
                            className="shrink-0 w-24 h-16 rounded-lg overflow-hidden transition-all duration-300 cursor-pointer hover:opacity-90"
                            style={{
                                border: i === index ? '2px solid #FFA500' : '1px solid rgba(255,255,255,0.15)',
                                opacity: i === index ? 1 : 0.5,
                                transform: i === index ? 'translateY(-2px)' : 'none',
                            }}
                        >
                            <img src={img.src} alt="" loading="lazy" className="w-full h-full object-cover" />
                        </button>
                    ))}
                </div>
            )}

            {/* lightbox — portalled to <body> so page sections can't stack on top of it */}
            {lightbox !== 'closed' && createPortal(
                <div
                    className="gallery-anim fixed inset-0 z-50 flex items-center justify-center text-white"
                    style={{
                        background: 'rgba(0,0,0,0.92)',
                        animation: `${closing ? 'gallery-fade-out' : 'gallery-fade-in'} ${LIGHTBOX_MS}ms ease forwards`,
                        pointerEvents: closing ? 'none' : 'auto',
                    }}
                    onClick={closeLightbox}
                    role="dialog"
                    aria-modal="true"
                    aria-label={current.caption}
                    {...swipe}
                >
                    <div
                        className="relative flex items-center justify-center"
                        style={{
                            animation: `${closing ? 'gallery-zoom-out' : 'gallery-zoom-in'} ${LIGHTBOX_MS}ms cubic-bezier(0.2, 0.8, 0.2, 1) forwards`,
                        }}
                    >
                        {images.map((img, i) => (
                            <img
                                key={img.src}
                                src={img.src}
                                alt={img.caption}
                                onClick={(e) => e.stopPropagation()}
                                className="max-w-[92vw] max-h-[86vh] object-contain"
                                style={{
                                    position: i === index ? 'relative' : 'absolute',
                                    opacity: i === index ? 1 : 0,
                                    pointerEvents: i === index ? 'auto' : 'none',
                                    transition: 'opacity 400ms ease',
                                }}
                            />
                        ))}
                    </div>
                    <button
                        type="button"
                        onClick={closeLightbox}
                        aria-label="Close"
                        className="absolute top-5 right-5 w-11 h-11 rounded-full flex items-center justify-center text-white hover:bg-black/70 hover:rotate-90 transition-all duration-300 cursor-pointer"
                        style={glass}
                    >
                        <span aria-hidden="true">✕</span>
                    </button>
                    {count > 1 && (
                        <>
                            <ArrowButton dir="prev" onClick={() => go(-1)} />
                            <ArrowButton dir="next" onClick={() => go(1)} />
                        </>
                    )}
                    <p className="absolute bottom-5 left-0 right-0 text-center text-xs uppercase tracking-widest opacity-70">
                        {current.caption} · {index + 1} / {count}
                    </p>
                </div>,
                document.body,
            )}
        </div>
    )
}
