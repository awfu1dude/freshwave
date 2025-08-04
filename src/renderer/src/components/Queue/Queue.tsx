import usePlayer from "@renderer/hooks/usePlayer"
import "./Queue.css"
import { useCallback } from "react";

const Queue = (): React.JSX.Element => {
    const { playlist, currentTrackIndex, handleSkipTo, timeLabel } = usePlayer()

    // const convertTime = useCallback((duration: number): string => {
    //     const minutes = parseInt(`${duration / 60}`);
    //     const seconds = parseInt(`${duration % 60}`);
    //     return `${minutes}m ${seconds}s`;
    // }, []);

    const convertSize = useCallback((filesize: number): string => {
        if (filesize < 1024) {
            return `${filesize} B`;
        }
        else if (filesize < 1048576) {
            return `${(filesize / 1024).toFixed(2)} KB`;
        }
        else if (filesize < 1073741824) {
            return `${(filesize / 1048576).toFixed(2)} MB`;
        }
        return `${(filesize / 1073741824).toFixed(2)} GB`;
    }, []);

    // const convertBitrate = useCallback((bitrate: number): string => {
    //     return `${(bitrate / 1000).toFixed(2)} Kbps`;
    // }, []);

    // const convertSampleRate = useCallback((samplerate: number): string => {
    //     return `${samplerate} Hz`;
    // }, []);


    return (
        <div className="queue">
            <div className="queue-header">
                <div className="artwork"></div>
                <div className="order">#</div>
                <div className="title">Title</div>
                <div className="artist">Artist</div>
                <div className="album">Album</div>
                <div className="year">Year</div>
                <div className="genre">Genre</div>
                <div className="duration">Duration</div>
                <div className="container">Container</div>
                <div className="filesize">Filesize</div>
            </div>
            <div className="queue-body">
                {playlist.map((track, index) => (
                    <div key={track.id}
                        onClick={() => handleSkipTo(index)}
                        className={`queue-item${currentTrackIndex === index ? ' current' : ''}`}>
                        <div className="artwork">
                            {!track?.artwork && <div className="placeholder"></div>}
                            {track?.artwork && <img src={track.artwork} alt="artwork" />}
                        </div>
                        <div className="order">{track.common.queue ?? '-'}</div>
                        <div className="title">{track.common.title ?? '-'}</div>
                        <div className="artist">{track.common.artists?.join(', ') ?? '-'}</div>
                        <div className="album">{track.common.album ?? '-'}</div>
                        <div className="year">{!Number.isNaN(track.common.year) ? track.common.year : '-'}</div>
                        <div className="genre">{track.common.genre?.join(', ') ?? '-'}</div>
                        <div className="duration">{timeLabel(track.format.duration ?? 0)}</div>
                        <div className="container">{track.format.container}</div>
                        <div className="filesize">{convertSize(track.filesize)}</div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Queue