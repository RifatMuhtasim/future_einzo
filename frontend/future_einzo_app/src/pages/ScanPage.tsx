import { Camera, CameraResultType, CameraSource } from '@capacitor/camera'
import { useState } from 'react'

export function ScanPage() {
  const [photo, setPhoto] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  // Placeholder: captures a photo. Sheet detection and AI marking come later.
  async function capture() {
    setError(null)
    try {
      const image = await Camera.getPhoto({
        quality: 80,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera,
      })
      setPhoto(image.dataUrl ?? null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Camera unavailable.')
    }
  }

  return (
    <section>
      <h2 className="text-xl font-semibold">Scan Sheet</h2>
      <p className="mt-1 text-sm text-slate-500">
        Placeholder — capture an activity sheet for later marking.
      </p>
      <button
        type="button"
        onClick={capture}
        className="mt-4 rounded bg-teal-700 px-3 py-1.5 text-sm text-white"
      >
        Capture
      </button>
      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
      {photo && <img src={photo} alt="Captured sheet" className="mt-4 max-w-xs rounded border" />}
    </section>
  )
}
