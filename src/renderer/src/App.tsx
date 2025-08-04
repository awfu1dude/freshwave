import { useRef } from 'react'
import Player from './components/Player/Player'
import Queue from './components/Queue/Queue'
import Titlebar from './components/Titlebar/Titlebar'

function App(): React.JSX.Element {
  const openFilesContextMenuRef = useRef<HTMLDivElement>(null)

  const handleOpenContextMenu = (contextMenu: React.RefObject<HTMLDivElement | null>): void => {
    if (!contextMenu) return
    contextMenu.current?.classList.toggle('show')
  }

  const handleCloseContextMenu = (contextMenu: React.RefObject<HTMLDivElement | null>): void => {
    if (!contextMenu) return
    contextMenu.current?.classList.remove('show')
  }

  return (
    <>
      <Titlebar openFilesContextMenuRef={openFilesContextMenuRef} handleOpenContextMenu={handleOpenContextMenu} />
      <main onClick={() => handleCloseContextMenu(openFilesContextMenuRef)}>
        <Queue />
      </main>
      <Player />
    </>
  )
}

export default App
