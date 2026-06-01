import { create } from 'zustand'
import { PageElement, CanvasState } from './editor-types'
import { nanoid } from 'nanoid'

interface EditorStore {
  elements: PageElement[]
  selectedElementId: string | null
  history: PageElement[][]
  historyIndex: number
  clipboard: PageElement | null
  projectId: string
  pageName: string

  // Selection
  selectElement: (id: string | null) => void
  isSelected: (id: string) => boolean

  // Elements
  addElement: (element: PageElement, parentId?: string) => void
  updateElement: (id: string, props: Partial<PageElement>) => void
  deleteElement: (id: string) => void
  moveElement: (id: string, newIndex: number, parentId?: string) => void

  // Clipboard
  copyElement: (id: string) => void
  pasteElement: (parentId?: string) => void
  cutElement: (id: string) => void

  // History
  undo: () => void
  redo: () => void
  canUndo: () => boolean
  canRedo: () => boolean

  // State
  setElements: (elements: PageElement[]) => void
  getElement: (id: string) => PageElement | undefined
  initialize: (projectId: string, page: { id: string; name: string; elements: PageElement[] }) => void
}

const addToHistory = (elements: PageElement[]): [PageElement[][], number] => {
  const copy = JSON.parse(JSON.stringify(elements))
  return [[copy], 0]
}

const findElement = (
  elements: PageElement[],
  id: string
): PageElement | undefined => {
  for (const element of elements) {
    if (element.id === id) return element
    if (element.children) {
      const found = findElement(element.children, id)
      if (found) return found
    }
  }
  return undefined
}

const updateElementInTree = (
  elements: PageElement[],
  id: string,
  updater: (el: PageElement) => PageElement
): PageElement[] => {
  return elements.map((element) => {
    if (element.id === id) {
      return updater(element)
    }
    if (element.children) {
      return {
        ...element,
        children: updateElementInTree(element.children, id, updater),
      }
    }
    return element
  })
}

const deleteElementFromTree = (
  elements: PageElement[],
  id: string
): PageElement[] => {
  return elements
    .filter((element) => element.id !== id)
    .map((element) => ({
      ...element,
      children: element.children
        ? deleteElementFromTree(element.children, id)
        : element.children,
    }))
}

export const useEditorStore = create<EditorStore>((set, get) => ({
  elements: [],
  selectedElementId: null,
  history: [[]],
  historyIndex: 0,
  clipboard: null,
  projectId: '',
  pageName: 'Untitled Page',

  selectElement: (id) => set({ selectedElementId: id }),

  isSelected: (id) => get().selectedElementId === id,

  addElement: (element, parentId) => {
    set((state) => {
      let newElements = [...state.elements]

      if (parentId) {
        newElements = updateElementInTree(newElements, parentId, (parent) => ({
          ...parent,
          children: [...(parent.children || []), element],
        }))
      } else {
        newElements.push(element)
      }

      const [newHistory, newIndex] = addToHistory(newElements)
      return {
        elements: newElements,
        history: newHistory,
        historyIndex: newIndex,
        selectedElementId: element.id,
      }
    })
  },

  updateElement: (id, props) => {
    set((state) => {
      const newElements = updateElementInTree(state.elements, id, (element) => ({
        ...element,
        ...props,
      }))

      const [newHistory, newIndex] = addToHistory(newElements)
      return {
        elements: newElements,
        history: newHistory,
        historyIndex: newIndex,
      }
    })
  },

  deleteElement: (id) => {
    set((state) => {
      const newElements = deleteElementFromTree(state.elements, id)

      const [newHistory, newIndex] = addToHistory(newElements)
      return {
        elements: newElements,
        history: newHistory,
        historyIndex: newIndex,
        selectedElementId: null,
      }
    })
  },

  moveElement: (id, newIndex, parentId) => {
    set((state) => {
      const element = findElement(state.elements, id)
      if (!element) return state

      let newElements = deleteElementFromTree(state.elements, id)

      if (parentId) {
        newElements = updateElementInTree(newElements, parentId, (parent) => {
          const children = [...(parent.children || [])]
          children.splice(newIndex, 0, element)
          return { ...parent, children }
        })
      } else {
        newElements.splice(newIndex, 0, element)
      }

      const [newHistory, newIndex2] = addToHistory(newElements)
      return {
        elements: newElements,
        history: newHistory,
        historyIndex: newIndex2,
      }
    })
  },

  copyElement: (id) => {
    const element = findElement(get().elements, id)
    if (element) {
      set({ clipboard: JSON.parse(JSON.stringify(element)) })
    }
  },

  pasteElement: (parentId) => {
    const { clipboard } = get()
    if (clipboard) {
      const copy = JSON.parse(JSON.stringify(clipboard))
      copy.id = nanoid()
      get().addElement(copy, parentId)
    }
  },

  cutElement: (id) => {
    get().copyElement(id)
    get().deleteElement(id)
  },

  undo: () => {
    set((state) => {
      if (state.historyIndex > 0) {
        const newIndex = state.historyIndex - 1
        return {
          elements: JSON.parse(JSON.stringify(state.history[newIndex])),
          historyIndex: newIndex,
        }
      }
      return state
    })
  },

  redo: () => {
    set((state) => {
      if (state.historyIndex < state.history.length - 1) {
        const newIndex = state.historyIndex + 1
        return {
          elements: JSON.parse(JSON.stringify(state.history[newIndex])),
          historyIndex: newIndex,
        }
      }
      return state
    })
  },

  canUndo: () => get().historyIndex > 0,

  canRedo: () => get().historyIndex < get().history.length - 1,

  setElements: (elements) => {
    set((state) => {
      const [newHistory, newIndex] = addToHistory(elements)
      return {
        elements,
        history: newHistory,
        historyIndex: newIndex,
      }
    })
  },

  getElement: (id) => findElement(get().elements, id),

  initialize: (projectId, page) => {
    const [newHistory, newIndex] = addToHistory(page.elements)
    set({
      projectId,
      pageName: page.name,
      elements: page.elements,
      history: newHistory,
      historyIndex: newIndex,
      selectedElementId: null,
      clipboard: null,
    })
  },
}))
