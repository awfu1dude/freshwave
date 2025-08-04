import usePlayer from '@renderer/hooks/usePlayer'
import './Player.css'
import { useMemo, useRef, useState } from 'react'
import { Vibrant } from 'node-vibrant/browser'

function Player(): React.JSX.Element {
  const { currentTrack: track, isPlaying, currentTime, duration, handlePlayPause, handleSkipPrev, handleSkipNext, handleSeekTo, timeLabel } = usePlayer()
  const progressbarRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const [bgColor, setBgColor] = useState<number[]>([0, 0, 0])
  const progress = useMemo(() => {
    return currentTime / duration
  }, [currentTime, duration])

  const getVibrantColor = (): void => {
    if (!imageRef.current) return;
    Vibrant.from(imageRef.current.src).getPalette().then(pallete => {
      const color = pallete.LightMuted?.rgb ?? [60, 60, 60]
      setBgColor(color)
    })
  }

  const handleProgressbarClick = (e: React.MouseEvent<HTMLDivElement>): void => {
    const rect = e.currentTarget.getBoundingClientRect()
    const value = (e.clientX - rect.x) / rect.width
    // if (!currentTime) return handleSeekTo(value * 100)
    handleSeekTo(value * duration)
  }

  return (
    <div className="player" style={{ backgroundColor: `rgba(${bgColor[0]},${bgColor[1]},${bgColor[2]}, 0.2)` }}>
      <div className="progress-bar" ref={progressbarRef} onClick={handleProgressbarClick}>
        <div className="progress" style={{ width: `${progress * 100}%` }}></div>
      </div>
      {track?.artwork && <img className="image-blur" src={track.artwork} />}
      <div className="track">
        <div className="cover">
          {!track?.artwork && <div className="placeholder"></div>}
          {track?.artwork && <img ref={imageRef} onLoad={getVibrantColor} src={track.artwork} />}
        </div>
        <div className="metadata">
          <h2>{track ? track.common.title : 'Title'}</h2>
          <p>{track ? track.common.artists?.join(', ') : 'Artist'}</p>
        </div>
      </div>
      <div className="timing">
        <span className="current-time">{timeLabel(currentTime)}</span>
        /
        <span className="duration">{timeLabel(duration)}</span>
      </div>
      <div className="controls">
        <div className="btn prev" onClick={handleSkipPrev}>
          <div className="icon"></div>
        </div>
        <div className="btn play" onClick={handlePlayPause}>
          <div className={`icon ${isPlaying ? 'playing' : 'paused'}`}></div>
        </div>
        <div className="btn next" onClick={handleSkipNext}>
          <div className="icon"></div>
        </div>
      </div>
    </div>
  )
}

export default Player
