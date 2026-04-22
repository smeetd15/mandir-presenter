# Mandir Presenter

A desktop presentation application for Mandir and Satsang events, built with Electron + React.

## Features

- **Slide Editor** — text formatting (font, size, color, alignment), solid color / image / video backgrounds
- **Live Output** — fullscreen output window on a second display/projector, with fade/slide transitions
- **Multi-screen** — separate Output Window + Stage Display (with notes + clock)
- **Media Library** — add images and videos, insert as slides
- **Playlist System** — arrange slides from multiple presentations for events
- **Satsang Diksha** — offline search of all 5 chapters with English + Gujarati text; insert any verse as a slide
- **Lower Thirds** — overlay text on the output with auto-hide timer
- **Timer** — count up / count down with configurable target
- **Import / Export** — JSON format
- **Keyboard Shortcuts** — `→` next, `←` prev, `Esc` clear output

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run in development (browser preview, no Electron IPC)
npm run vite

# 3. Run the full Electron desktop app
npm run dev
```

## Project Structure

```
mandir_presenter/
├── electron/
│   ├── main.js          # Electron main process — window management, IPC, file dialogs
│   └── preload.js       # Context bridge — exposes safe electronAPI to renderer
├── src/
│   ├── App.jsx          # Routes to control / output / stage window based on URL param
│   ├── main.jsx         # React entry point
│   ├── store/
│   │   └── useStore.js  # Zustand store — all app state + persistence
│   └── components/
│       ├── ControlApp.jsx              # Main operator window shell
│       ├── common/
│       │   ├── Sidebar.jsx             # Left navigation tabs
│       │   ├── TitleBar.jsx            # Draggable title bar
│       │   ├── SlideCanvas.jsx         # Reusable slide renderer (editor + output)
│       │   ├── SettingsPanel.jsx       # Display, shortcuts, about
│       ├── Editor/
│       │   ├── EditorPanel.jsx         # Editor layout
│       │   ├── PresentationList.jsx    # Create / rename / delete presentations
│       │   ├── SlideList.jsx           # Slide strip thumbnails
│       │   ├── SlidePreviewLarge.jsx   # Large center preview + Send Live button
│       │   ├── SlideEditor.jsx         # Tab container for Text/Background/Notes
│       │   └── tabs/
│       │       ├── TextTab.jsx         # Font, size, color, alignment controls
│       │       ├── BackgroundTab.jsx   # Color / image / video background picker
│       │       └── NotesTab.jsx        # Speaker notes
│       ├── Presenter/
│       │   ├── OutputWindow.jsx        # Fullscreen output (projector window)
│       │   ├── LivePreview.jsx         # Output monitor in control panel
│       │   ├── OutputControls.jsx      # Display selector, output toggle, stage button
│       │   └── TimerControl.jsx        # Count up / count down timer
│       ├── LowerThird/
│       │   └── LowerThirdControl.jsx   # Send/hide lower third overlay
│       ├── StageDisplay/
│       │   └── StageDisplay.jsx        # Stage monitor (notes + clock)
│       ├── MediaLibrary/
│       │   └── MediaLibrary.jsx        # Image / video library
│       ├── Playlist/
│       │   └── PlaylistPanel.jsx       # Playlist builder
│       └── SatsangDiksha/
│           └── SatsangDiksha.jsx       # Offline Diksha browser + search
├── data/
│   └── satsang_diksha.json             # Offline Satsang Diksha database (5 chapters)
├── public/
│   └── data/
│       └── satsang_diksha.json         # Same file served by Vite dev server
└── .claude/
    └── launch.json                     # Preview server config
```

## Suggested Future Improvements

1. **SQLite full-text search** for Satsang Diksha — faster search across larger databases
2. **Drag-and-drop** slide reordering in the slide strip and playlist
3. **Multiple text boxes** per slide with independent positioning
4. **Song / lyrics mode** — auto-advance verses on keypress
5. **Scripture database expansion** — Vachanamrut, Swamini Vato, Satsang Diksha full text
6. **Cloud sync** — sync presentations across devices via a simple REST API
7. **MIDI/NDI support** — hardware controller integration for live events
8. **Announcement ticker** — scrolling text overlay on output
9. **Background blur** — frosted glass effect behind text
10. **Auto-update** via electron-updater
