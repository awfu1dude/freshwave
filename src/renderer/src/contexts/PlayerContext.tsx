import { IPlayerContext } from "@renderer/types/types"
import { createContext } from "react"

const PlayerContext = createContext<IPlayerContext>({
    audioRef: null,
    currentTime: 0,
    duration: 0,
    isPlaying: false,
    playlist: [],
    currentTrack: null,
    currentTrackIndex: 0,
    handlePlayPause: () => { },
    handleSkipPrev: () => { },
    handleSkipNext: () => { },
    handleSkipTo: () => { },
    handleSeekTo: () => { },
    handleLoadPlaylist: () => { },
    timeLabel: () => '',
})

export default PlayerContext