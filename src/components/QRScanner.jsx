import React, { useEffect, useRef, useState } from 'react'
import jsQR from 'jsqr'

export default function QRScanner({ onDetected }) {
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const animationRef = useRef(null)
  const streamRef = useRef(null)
  const [error, setError] = useState('')
  const [scanning, setScanning] = useState(false)

  useEffect(() => {
    start()
    return stop
  }, [])

  const start = async () => {
    setError('')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play()
        setScanning(true)
        tick()
      }
    } catch (e) {
      setError('Camera access denied or not available')
    }
  }

  const stop = () => {
    setScanning(false)
    if (animationRef.current) cancelAnimationFrame(animationRef.current)
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop())
      streamRef.current = null
    }
  }

  const tick = () => {
    if (!videoRef.current || !canvasRef.current) return
    const video = videoRef.current
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (video.readyState === video.HAVE_ENOUGH_DATA) {
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      const code = jsQR(imageData.data, imageData.width, imageData.height)
      if (code) {
        onDetected(code.data)
        stop()
        return
      }
    }
    animationRef.current = requestAnimationFrame(tick)
  }

  return (
    <div className="qr-scanner">
      <div className="scanner-box">
        <video ref={videoRef} className="video" muted playsInline />
        <canvas ref={canvasRef} style={{ display: 'none' }} />
        {!scanning && <div className="muted">Camera stopped</div>}
      </div>

      {error && <div className="error">{error}</div>}

      <div className="muted small">Point camera at a QR code.</div>
      <div style={{ marginTop: 12 }}>
        <button className="btn" onClick={start}>Start Camera</button>
        <button className="btn" onClick={stop}>Stop Camera</button>
      </div>
    </div>
  )
}
