import PlayerContext from "@renderer/contexts/PlayerContext"
import { IPlayerContext } from "@renderer/types/types"
import { useContext } from "react"

const usePlayer = (): IPlayerContext => {
    const {
        audioRef,
        currentTime,
        duration,
        isPlaying,
        playlist,
        currentTrack,
        currentTrackIndex,
        handlePlayPause,
        handleSkipPrev,
        handleSkipNext,
        handleSkipTo,
        handleSeekTo,
        handleLoadPlaylist,
        timeLabel,
    } = useContext(PlayerContext)
    return {
        audioRef,
        currentTime,
        duration,
        isPlaying,
        playlist,
        currentTrack,
        currentTrackIndex,
        handlePlayPause,
        handleSkipPrev,
        handleSkipNext,
        handleSkipTo,
        handleSeekTo,
        handleLoadPlaylist,
        timeLabel,
    }
}

export default usePlayer