import React, { useEffect, useRef } from 'react'

const Video = () => {
  const videoRef = useRef(null)
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.style.transform = 'scale(1)'
      videoRef.current.style.transition = 'transform 8s cubic-bezier(.77,0,.18,1)'
      setTimeout(() => {
        videoRef.current.style.transform = 'scale(1.07)'
      }, 300)
    }
  }, [])
  return (
    <div className='h-full w-full'>
      {/* Use absolute path for public assets */}
      <video ref={videoRef} className='h-full w-full object-cover' autoPlay loop muted src="/video.mp4"></video>
    </div>
  )
}

export default Video