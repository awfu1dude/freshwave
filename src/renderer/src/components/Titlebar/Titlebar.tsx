import './Titlebar.css'
import { IAudioMetadata } from 'music-metadata'
import { ITrack } from '@renderer/types/types'
import usePlayer from '@renderer/hooks/usePlayer'
import Menu from '../Menu/Menu'

interface ITitlebarProps {
  openFilesContextMenuRef: React.RefObject<HTMLDivElement | null>
  handleOpenContextMenu: (contextMenu: React.RefObject<HTMLDivElement | null>) => void
}

function Titlebar({ openFilesContextMenuRef, handleOpenContextMenu }: ITitlebarProps): React.JSX.Element {
  const { handleLoadPlaylist } = usePlayer()

  const minimizeWindow = (): void => window.electron.ipcRenderer.send('minimize-window')
  const maximizeWindow = (): void => window.electron.ipcRenderer.send('maximize-window')
  const closeWindow = (): void => window.electron.ipcRenderer.send('close-window')

  const openAudioDialog = (): Promise<string[]> => window.electron.ipcRenderer.invoke('open-file-dialog')
  const getMetadata = (filePath: string): Promise<IAudioMetadata> => window.electron.ipcRenderer.invoke('get-metadata', filePath)
  const getFileName = (filePath: string): Promise<string> => window.electron.ipcRenderer.invoke('get-name', filePath)
  const getFileSize = (filePath: string): Promise<number> => window.electron.ipcRenderer.invoke('get-size', filePath)
  // const readAudio = (filePath: string): Promise<string> => window.electron.ipcRenderer.invoke('read-audio', filePath)
  const uint8arrayToBase64 = async (array: Uint8Array<ArrayBufferLike>): Promise<string> => await window.electron.ipcRenderer.invoke('uint8array-to-base64', array)

  const openFileDialog = async (): Promise<void> => {
    const filePaths: string[] = await openAudioDialog()
    if (!filePaths) return
    const tracks: ITrack[] = []
    for (let i = 0; i < filePaths.length; i++) {
      const filePath = filePaths[i]
      const metadata: IAudioMetadata = await getMetadata(filePath)
      const fileName = await getFileName(filePath)
      const fileSize = await getFileSize(filePath)
      const artwork = metadata.common.picture ? await uint8arrayToBase64(metadata.common.picture![0].data) : undefined
      const track: ITrack = {
        id: i,
        common: {
          album: metadata.common.album ?? null,
          albumartist: metadata.common.albumartist ?? null,
          artist: metadata.common.artist ?? null,
          artists: metadata.common.artists ?? null,
          genre: metadata.common.genre ?? null,
          label: metadata.common.label ?? null,
          title: metadata.common.title ?? null,
          queue: metadata.common.track.no ?? null,
          year: metadata.common.year ?? null,
        },
        format: {
          bitrate: metadata.format.bitrate ?? null,
          codec: metadata.format.codec ?? null,
          codecProfile: metadata.format.codecProfile ?? null,
          container: metadata.format.container ?? null,
          duration: metadata.format.duration ?? null,
          numberOfChannels: metadata.format.numberOfChannels ?? null,
          numberOfSamples: metadata.format.numberOfSamples ?? null,
          sampleRate: metadata.format.sampleRate ?? null
        },
        artwork: artwork ?? null,
        url: filePath,
        filename: fileName,
        filesize: fileSize,
      }
      tracks.push(track)
    }
    console.log(tracks)
    handleLoadPlaylist(tracks)
  }

  return (
    <>
      <div className="titlebar">
        <div className="title">
          <div className="logo"></div>
          <Menu
            openFilesContextMenuRef={openFilesContextMenuRef}
            handleOpenContextMenu={handleOpenContextMenu}
            openFileDialog={openFileDialog} />
        </div>
        <div className="btns">
          <div className="btn minimize" onClick={minimizeWindow}>
            <div className="icon"></div>
          </div>
          <div className="btn maximize" onClick={maximizeWindow}>
            <div className="icon"></div>
          </div>
          <div className="btn close" onClick={closeWindow}>
            <div className="icon"></div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Titlebar
