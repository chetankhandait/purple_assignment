import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { Image as ImageIcon, Warning } from '../icons'

const BOX = 376
const RING = 280

function Modal({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/[0.17] p-4" role="dialog" aria-modal="true" aria-label={label}>
      <div className="flex w-full max-w-[440px] flex-col gap-5 rounded-[20px] bg-white p-8 font-inter shadow-[0_12px_40px_rgba(0,0,0,0.25)]">{children}</div>
    </div>
  )
}

function Actions({ onCancel, primary, onPrimary }: { onCancel: () => void; primary: string; onPrimary: () => void }) {
  return (
    <div className="flex gap-3">
      <button type="button" onClick={onCancel} className="h-12 w-[158px] text-[14px] font-medium leading-[17px] text-muted hover:text-ink-2">Cancel</button>
      <button type="button" onClick={onPrimary} className="h-12 flex-1 rounded-lg bg-ink px-6 text-[16px] font-medium leading-6 text-white hover:bg-[#2b2a32]">{primary}</button>
    </div>
  )
}

/** 3f — Crop Photo (After Upload). Drag to reposition, slider to zoom. */
export function CropDialog({ src, onCancel, onSave, onFail }: { src: string; onCancel: () => void; onSave: (dataUrl: string) => void; onFail: () => void }) {
  const [img, setImg] = useState<HTMLImageElement | null>(null)
  const [zoom, setZoom] = useState(1.25)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const drag = useRef<{ x: number; y: number; px: number; py: number } | null>(null)

  const failRef = useRef(onFail)
  failRef.current = onFail
  useEffect(() => {
    const i = new Image()
    i.onload = () => (i.naturalWidth ? setImg(i) : failRef.current())
    i.onerror = () => failRef.current()
    i.src = src
  }, [src])

  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onCancel()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [onCancel])

  // Image is drawn to cover the box at zoom=1.
  const base = img ? Math.max(BOX / img.naturalWidth, BOX / img.naturalHeight) : 1
  const w = img ? img.naturalWidth * base * zoom : BOX
  const h = img ? img.naturalHeight * base * zoom : BOX
  const clamp = (p: { x: number; y: number }) => ({
    x: Math.min(Math.max(p.x, RING / 2 - w / 2), w / 2 - RING / 2),
    y: Math.min(Math.max(p.y, RING / 2 - h / 2), h / 2 - RING / 2),
  })
  const c = clamp(pos)

  const down = (e: PointerEvent) => {
    ;(e.target as Element).setPointerCapture(e.pointerId)
    drag.current = { x: e.clientX, y: e.clientY, px: c.x, py: c.y }
  }
  const move = (e: PointerEvent) => {
    const d = drag.current
    if (d) setPos({ x: d.px + e.clientX - d.x, y: d.py + e.clientY - d.y })
  }

  const save = () => {
    if (!img) return
    const out = 400
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = out
    const ctx = canvas.getContext('2d')!
    const scale = out / RING
    // Image top-left relative to ring top-left, in box pixels.
    const left = BOX / 2 - w / 2 + c.x - (BOX - RING) / 2
    const top = BOX / 2 - h / 2 + c.y - (BOX - RING) / 2
    ctx.drawImage(img, left * scale, top * scale, w * scale, h * scale)
    onSave(canvas.toDataURL('image/jpeg', 0.9))
  }

  return (
    <Modal label="Crop your photo">
      <h2 className="text-center text-[22px] font-bold leading-[27px] text-ink-2">Crop your photo</h2>
      <p className="text-center text-[13px] leading-4 text-muted">For best results, use a PNG or JPG image at least 300 × 300px.</p>
      <div
        className="relative size-[376px] max-w-full touch-none overflow-hidden rounded-xl bg-chip"
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={() => (drag.current = null)}
        style={{ cursor: drag.current ? 'grabbing' : 'grab' }}
      >
        {img && (
          <img
            src={src}
            alt=""
            draggable={false}
            className="pointer-events-none absolute max-w-none select-none"
            style={{ width: w, height: h, left: BOX / 2 - w / 2 + c.x, top: BOX / 2 - h / 2 + c.y }}
          />
        )}
        <div
          className="pointer-events-none absolute top-12 left-12 size-[280px] rounded-full border-2 border-white"
          style={{ boxShadow: '0 0 0 2000px rgba(0,0,0,0.30)' }}
        />
      </div>
      <div className="flex h-5 items-center gap-3.5">
        <ImageIcon size={16} className="text-ink-2" />
        <input
          type="range"
          min={1}
          max={3}
          step={0.01}
          value={zoom}
          aria-label="Zoom"
          onChange={(e) => setZoom(Number(e.target.value))}
          className="crop-range flex-1"
          style={{ ['--p' as string]: `${((zoom - 1) / 2) * 100}%` }}
        />
        <ImageIcon size={20} className="text-ink-2" />
      </div>
      <Actions onCancel={onCancel} primary="Save Photo" onPrimary={save} />
    </Modal>
  )
}

/** 3f — Crop Photo (Upload Failed). */
CropDialog.Failed = function Failed({ onCancel, onRetry }: { onCancel: () => void; onRetry: () => void }) {
  return (
    <Modal label="Upload failed">
      <h2 className="text-center text-[22px] font-bold leading-[27px] text-ink-2">Upload failed</h2>
      <p className="text-center text-[13px] leading-4 text-muted">Check your connection and try again.</p>
      <div className="flex aspect-square w-full flex-col items-center justify-center gap-3.5 rounded-xl bg-chip">
        <span className="flex size-14 items-center justify-center rounded-full bg-white">
          <Warning size={28} className="text-ink-2" />
        </span>
        <span className="text-[14px] font-medium leading-[17px] text-ink-2">Upload failed</span>
      </div>
      <Actions onCancel={onCancel} primary="Try Again" onPrimary={onRetry} />
    </Modal>
  )
}
