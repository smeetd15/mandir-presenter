import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { v4 as uuid } from 'uuid'

// Default blank slide template
const blankSlide = (overrides = {}) => ({
  id: uuid(),
  title: 'New Slide',
  text: '',
  fontFamily: 'Arial',
  fontSize: 72,
  fontColor: '#ffffff',
  fontWeight: 'normal',
  fontStyle: 'normal',
  textAlign: 'center',
  textVerticalAlign: 'center',
  bgType: 'color',       // 'color' | 'image' | 'video'
  bgColor: '#000000',
  bgImage: null,
  bgVideo: null,
  bgOpacity: 1,
  notes: '',
  transition: 'fade',   // 'none' | 'fade' | 'slide'
  ...overrides,
})

const defaultPresentation = () => ({
  id: uuid(),
  name: 'Untitled Presentation',
  slides: [blankSlide({ title: 'Slide 1' })],
  createdAt: Date.now(),
  updatedAt: Date.now(),
})

const useStore = create(
  persist(
    (set, get) => ({
      // ── Presentations library ────────────────────────────────────────────
      presentations: [defaultPresentation()],
      activePresId: null,
      activeSlideId: null,

      setActivePresentation: (id) => {
        const pres = get().presentations.find(p => p.id === id)
        set({ activePresId: id, activeSlideId: pres?.slides[0]?.id ?? null })
      },

      createPresentation: (name = 'New Presentation') => {
        const pres = defaultPresentation()
        pres.name = name
        set(s => ({
          presentations: [...s.presentations, pres],
          activePresId: pres.id,
          activeSlideId: pres.slides[0].id,
        }))
        return pres
      },

      deletePresentation: (id) => set(s => ({
        presentations: s.presentations.filter(p => p.id !== id),
        activePresId: s.activePresId === id ? null : s.activePresId,
      })),

      renamePresentation: (id, name) => set(s => ({
        presentations: s.presentations.map(p =>
          p.id === id ? { ...p, name, updatedAt: Date.now() } : p
        ),
      })),

      importPresentation: (data) => {
        const pres = { ...data, id: uuid(), createdAt: Date.now(), updatedAt: Date.now() }
        set(s => ({ presentations: [...s.presentations, pres] }))
        return pres
      },

      // ── Slide CRUD ───────────────────────────────────────────────────────
      addSlide: (presId, overrides = {}) => {
        const slide = blankSlide(overrides)
        set(s => ({
          presentations: s.presentations.map(p =>
            p.id === presId
              ? { ...p, slides: [...p.slides, slide], updatedAt: Date.now() }
              : p
          ),
          activeSlideId: slide.id,
        }))
        return slide
      },

      duplicateSlide: (presId, slideId) => {
        const pres = get().presentations.find(p => p.id === presId)
        const src = pres?.slides.find(s => s.id === slideId)
        if (!src) return
        const copy = { ...src, id: uuid(), title: src.title + ' (copy)' }
        const idx = pres.slides.findIndex(s => s.id === slideId)
        const newSlides = [...pres.slides]
        newSlides.splice(idx + 1, 0, copy)
        set(s => ({
          presentations: s.presentations.map(p =>
            p.id === presId ? { ...p, slides: newSlides, updatedAt: Date.now() } : p
          ),
          activeSlideId: copy.id,
        }))
      },

      deleteSlide: (presId, slideId) => {
        const pres = get().presentations.find(p => p.id === presId)
        if (!pres) return
        const remaining = pres.slides.filter(s => s.id !== slideId)
        set(s => ({
          presentations: s.presentations.map(p =>
            p.id === presId ? { ...p, slides: remaining, updatedAt: Date.now() } : p
          ),
          activeSlideId: s.activeSlideId === slideId ? (remaining[0]?.id ?? null) : s.activeSlideId,
        }))
      },

      updateSlide: (presId, slideId, changes) => set(s => ({
        presentations: s.presentations.map(p =>
          p.id === presId
            ? {
                ...p,
                slides: p.slides.map(sl => sl.id === slideId ? { ...sl, ...changes } : sl),
                updatedAt: Date.now(),
              }
            : p
        ),
      })),

      reorderSlides: (presId, slides) => set(s => ({
        presentations: s.presentations.map(p =>
          p.id === presId ? { ...p, slides, updatedAt: Date.now() } : p
        ),
      })),

      setActiveSlide: (id) => set({ activeSlideId: id }),

      // ── Live output ──────────────────────────────────────────────────────
      liveSlide: null,          // currently displayed slide on output window
      outputActive: false,
      setLiveSlide: (slide) => set({ liveSlide: slide, outputActive: !!slide }),
      clearLiveSlide: () => set({ liveSlide: null, outputActive: false }),

      // ── Playlist ─────────────────────────────────────────────────────────
      playlists: [],
      activePlaylistId: null,

      createPlaylist: (name = 'New Playlist') => {
        const pl = { id: uuid(), name, items: [], createdAt: Date.now() }
        set(s => ({ playlists: [...s.playlists, pl], activePlaylistId: pl.id }))
        return pl
      },

      deletePlaylist: (id) => set(s => ({
        playlists: s.playlists.filter(p => p.id !== id),
        activePlaylistId: s.activePlaylistId === id ? null : s.activePlaylistId,
      })),

      addToPlaylist: (playlistId, item) => set(s => ({
        playlists: s.playlists.map(pl =>
          pl.id === playlistId ? { ...pl, items: [...pl.items, { ...item, pid: uuid() }] } : pl
        ),
      })),

      removeFromPlaylist: (playlistId, pid) => set(s => ({
        playlists: s.playlists.map(pl =>
          pl.id === playlistId ? { ...pl, items: pl.items.filter(i => i.pid !== pid) } : pl
        ),
      })),

      reorderPlaylist: (playlistId, items) => set(s => ({
        playlists: s.playlists.map(pl => pl.id === playlistId ? { ...pl, items } : pl),
      })),

      // ── Media library ─────────────────────────────────────────────────────
      mediaItems: [],
      addMediaItem: (item) => set(s => ({ mediaItems: [...s.mediaItems, item] })),
      removeMediaItem: (id) => set(s => ({ mediaItems: s.mediaItems.filter(i => i.id !== id) })),

      // ── UI state ─────────────────────────────────────────────────────────
      activeTab: 'editor',  // 'editor' | 'media' | 'playlist' | 'satsang' | 'settings'
      setActiveTab: (tab) => set({ activeTab: tab }),

      // ── Lower thirds ─────────────────────────────────────────────────────
      lowerThird: null,
      showLowerThird: (data) => set({ lowerThird: data }),
      hideLowerThird: () => set({ lowerThird: null }),

      // ── Timer ─────────────────────────────────────────────────────────────
      timer: { running: false, seconds: 0, direction: 'up', target: 0 },
      setTimer: (timer) => set(s => ({ timer: { ...s.timer, ...timer } })),
    }),
    {
      name: 'mandir-presenter-state',
      // Only persist the library data, not ephemeral UI state
      partialize: (s) => ({
        presentations: s.presentations,
        playlists: s.playlists,
        mediaItems: s.mediaItems,
      }),
    }
  )
)

export default useStore
export { blankSlide }
