export interface ITrack {
    id: number;
    common: ITrackCommon;
    format: ITrackFormat;
    artwork: string | null;
    url: string;
    filename: string;
    filesize: number;
}

export interface ITrackCommon {
    album: string | null;
    albumartist: string | null;
    artist: string | null;
    artists: string[] | null;
    genre: string[] | null;
    label: string[] | null;
    title: string | null;
    queue: number | null;
    year: number | null;
}

export interface ITrackFormat {
    bitrate: number | null;
    codec: string | null;
    codecProfile: string | null;
    container: string | null;
    duration: number | null;
    numberOfChannels: number | null;
    numberOfSamples: number | null;
    sampleRate: number | null;
}

export interface IPlayerContext {
    audioRef: React.RefObject<HTMLAudioElement | null> | null;
    currentTime: number;
    duration: number;
    isPlaying: boolean;
    playlist: ITrack[];
    currentTrack: ITrack | null;
    currentTrackIndex: number;
    handlePlayPause: () => void;
    handleSkipPrev: () => void;
    handleSkipNext: () => void;
    handleSkipTo: (index: number) => void;
    handleSeekTo: (duration: number) => void;
    handleLoadPlaylist: (tracks: ITrack[]) => void;
    timeLabel: (duration: number) => string;
}