interface IMenuProps {
    openFilesContextMenuRef: React.RefObject<HTMLDivElement | null>
    handleOpenContextMenu: (contextMenu: React.RefObject<HTMLDivElement | null>) => void
    openFileDialog: () => void
}

function Menu({ openFilesContextMenuRef, handleOpenContextMenu, openFileDialog }: IMenuProps): React.JSX.Element {

    return (
        <>
            <div className="menu">
                <div className="menu-item">
                    <div className="btn" onClick={() => handleOpenContextMenu(openFilesContextMenuRef)}>
                        File
                    </div>
                    <div ref={openFilesContextMenuRef} className="context-menu">
                        <div className="context-menu-item" onClick={() => {
                            openFileDialog()
                            openFilesContextMenuRef.current?.classList.remove('show')
                        }}>
                            <div className="icon"></div>
                            Open Audio
                        </div>
                        {/* <div className="context-menu-item" onClick={() => {
                            openFilesContextMenuRef.current?.classList.remove('show')
                        }}>
                            <div className="icon"></div>
                            Open Folder
                        </div> */}
                    </div>
                </div>
            </div>
        </>
    )
}

export default Menu