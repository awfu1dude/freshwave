import PlayerContext from "@renderer/contexts/PlayerContext"
import { IPlayerContext, ITrack } from "@renderer/types/types"
import { useCallback, useEffect, useRef, useState } from "react"

interface IPlayerProviderProps {
    children: React.ReactNode
}

// eslint-disable-next-line @typescript-eslint/explicit-function-return-type
const PlayerProvider = ({ children }: IPlayerProviderProps) => {
    const audioRef = useRef<HTMLAudioElement>(null)
    const [currentTime, setCurrentTime] = useState<number>(0)
    const [duration, setDuration] = useState<number>(0)
    const [isPlaying, setIsPlaying] = useState<boolean>(true)
    const [playlist, setPlaylist] = useState<ITrack[]>([])
    const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(0)
    const currentTrack: ITrack = playlist[currentTrackIndex] || null

    const handlePlayPause = useCallback(() => {
        if (!audioRef.current) return;
        if (audioRef.current.paused) {
            audioRef.current.play()
            setIsPlaying(true)
        }
        else {
            audioRef.current.pause()
            setIsPlaying(false)
        }
    }, [audioRef, setIsPlaying])

    const handleSkipPrev = useCallback(() => {
        if (audioRef.current && audioRef.current.currentTime > 3) {
            audioRef.current.currentTime = 0
            return
        }
        if (currentTrackIndex > 0)
            setCurrentTrackIndex(currentTrackIndex - 1)
        else
            setCurrentTrackIndex(playlist.length - 1)
        setIsPlaying(true);
    }, [currentTrackIndex, setCurrentTrackIndex, playlist, audioRef])

    const handleSkipNext = useCallback(() => {
        if (currentTrackIndex < playlist.length - 1)
            setCurrentTrackIndex(currentTrackIndex + 1)
        else
            setCurrentTrackIndex(0)
        setIsPlaying(true);
    }, [currentTrackIndex, setCurrentTrackIndex, playlist])

    const handleSkipTo = useCallback((index: number) => {
        if (currentTrackIndex < 0 || currentTrackIndex > playlist.length) return
        setCurrentTrackIndex(index)
    }, [currentTrackIndex, setCurrentTrackIndex, playlist])

    const handleLoadPlaylist = useCallback((tracks: ITrack[]) => {
        setCurrentTrackIndex(0)
        setPlaylist(tracks)
    }, [setPlaylist, setCurrentTrackIndex])

    const handleTimeUpdate = useCallback((e: React.SyntheticEvent<HTMLAudioElement>) => {
        setCurrentTime(e.currentTarget.currentTime);
    }, [setCurrentTime])

    const handleDurationChange = useCallback((e: React.SyntheticEvent<HTMLAudioElement>) => {
        setDuration(e.currentTarget.duration);
    }, [setDuration])

    const handleSeekTo = useCallback((duration: number) => {
        if (!audioRef.current) return;
        audioRef.current.currentTime = duration
    }, [audioRef])

    const timeLabel = useCallback((duration: number) => {
        const minutes = parseInt(`${duration / 60}`).toString().padStart(2, '0')
        const seconds = parseInt(`${duration % 60}`).toString().padStart(2, '0')
        return `${minutes}:${seconds}`
    }, [])

    useEffect(() => {
        if ('mediaSession' in navigator && currentTrack) {
            navigator.mediaSession.metadata = new MediaMetadata({
                title: currentTrack.common.title ?? '',
                artist: currentTrack.common.artists?.join(', ') ?? '',
                album: currentTrack.common.album ?? '',
                artwork: [
                    { src: currentTrack.artwork ?? '', sizes: '640x640', type: 'image/png' }
                ],
            })
            navigator.mediaSession.setActionHandler('play', () => {
                if (!audioRef.current) return;
                audioRef.current.play();
                setIsPlaying(true);
            })
            navigator.mediaSession.setActionHandler('pause', () => {
                if (!audioRef.current) return;
                audioRef.current.pause();
                setIsPlaying(false);
            })
            navigator.mediaSession.setActionHandler('previoustrack', handleSkipPrev)
            navigator.mediaSession.setActionHandler('nexttrack', handleSkipNext)
        }
    }, [currentTrack, handleSkipPrev, handleSkipNext])

    const providerValue: IPlayerContext = {
        audioRef: audioRef,
        currentTime: currentTime,
        duration: duration,
        isPlaying: isPlaying,
        playlist: playlist,
        currentTrack: currentTrack,
        currentTrackIndex: currentTrackIndex,
        handlePlayPause: handlePlayPause,
        handleSkipPrev: handleSkipPrev,
        handleSkipNext: handleSkipNext,
        handleSkipTo: handleSkipTo,
        handleSeekTo: handleSeekTo,
        handleLoadPlaylist: handleLoadPlaylist,
        timeLabel: timeLabel,
    }

    return (
        <PlayerContext.Provider value={providerValue}>
            {children}
            {currentTrack && <audio
                ref={audioRef}
                src={currentTrack.url}
                onTimeUpdate={handleTimeUpdate}
                onDurationChange={handleDurationChange}
                onEnded={handleSkipNext}
                autoPlay
                // controls
                loop={false}>
            </audio>}
        </PlayerContext.Provider>
    )
}

export default PlayerProvider