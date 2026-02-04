import { useState } from 'react'
import './VideoSection.css'

const VideoSection = () => {
  const [mutedVideos, setMutedVideos] = useState({ 0: true, 1: true })

  const videos = [
    {
      id: 1,
      title: 'Yash Car Bazaar',
      views: '10.2k views',
      status: 'Available Now',
      // Google Drive video embed URL
      videoUrl: 'https://drive.google.com/file/d/17iYKawCtuvgjeIMdsopF8XaL2RBwNM25/preview',
      thumbnail: '/showroom/1.jpg',
      isVideo: true
    },
    {
      id: 2,
      title: 'Yash Car Bazaar',
      views: '20.5k views',
      status: 'Available Now',
      videoUrl: 'https://drive.google.com/file/d/17iYKawCtuvgjeIMdsopF8XaL2RBwNM25/preview',
      thumbnail: '/showroom/2.jpg',
      isVideo: true
    }
  ]

  const toggleMute = (index) => {
    setMutedVideos(prev => ({
      ...prev,
      [index]: !prev[index]
    }))
  }

  const handleInquiry = () => {
    window.open('https://wa.me/919935369111?text=Hi, I saw your video and I am interested in buying a car.', '_blank')
  }

  return (
    <section className="video-section section">
      <div className="container">
        {/* Section Header */}
        <div className="video-section-header">
          <h2 className="section-title">
            Watch Cars & <span className="text-red">Showroom</span>
          </h2>
          <p className="section-subtitle">
            Check out our latest Instagram Reels & Video Tours
          </p>
        </div>

        {/* Video Cards */}
        <div className="video-cards">
          {videos.map((video, index) => (
            <div key={video.id} className="video-card">
              {/* Video Container */}
              <div className="video-container">
                {video.isVideo ? (
                  <iframe
                    src={video.videoUrl}
                    className="video-iframe"
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                    title={video.title}
                  />
                ) : (
                  <img 
                    src={video.thumbnail} 
                    alt={video.title}
                    className="video-thumbnail"
                  />
                )}
                
                {/* Mute Button - Only for non-iframe videos */}
                {!video.isVideo && (
                  <button 
                    className="mute-btn"
                    onClick={() => toggleMute(index)}
                    aria-label={mutedVideos[index] ? 'Unmute' : 'Mute'}
                  >
                    {mutedVideos[index] ? (
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                        <line x1="23" y1="9" x2="17" y2="15"/>
                        <line x1="17" y1="9" x2="23" y2="15"/>
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                        <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>
                      </svg>
                    )}
                  </button>
                )}

                {/* Video Info Overlay - Only for non-iframe */}
                {!video.isVideo && (
                  <div className="video-overlay-info">
                    <h4 className="video-title">{video.title}</h4>
                    <span className="video-views">{video.views}</span>
                  </div>
                )}
              </div>

              {/* Video Card Footer */}
              <div className="video-card-footer">
                <div className="video-status">
                  <span className="status-label">STATUS</span>
                  <span className="status-value">
                    <span className="status-dot"></span>
                    {video.status}
                  </span>
                </div>
                <button className="inquire-btn" onClick={handleInquiry}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                  Inquire
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default VideoSection
