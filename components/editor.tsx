'use client'

import { useEffect, useState } from 'react'
import { useEditorStore } from '@/lib/editor-store'
import { COMPONENT_LIBRARY, PageElement } from '@/lib/editor-types'
import { ElementRenderer } from './element-renderer'
import { ComponentPalette } from './component-palette'
import { PropertyPanel } from './property-panel'
import { Button } from '@/components/ui/button'
import { updateProject } from '@/app/actions/projects'
import { downloadHTML } from '@/lib/export-utils'
import { nanoid } from 'nanoid'

interface EditorProps {
  projectId: string
  initialElements?: PageElement[]
}

export function Editor({ projectId, initialElements = [] }: EditorProps) {
  const [isSaving, setIsSaving] = useState(false)
  const {
    elements,
    selectedElementId,
    setElements,
    selectElement,
    addElement,
    updateElement,
    deleteElement,
    undo,
    redo,
    canUndo,
    canRedo,
    copyElement,
    pasteElement,
    cutElement,
  } = useEditorStore()

  useEffect(() => {
    if (initialElements.length > 0) {
      setElements(initialElements)
    }
  }, [])

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isMac = typeof window !== 'undefined' && /Mac|iPhone|iPad|iPod/.test(navigator.platform)
      const modifier = isMac ? e.metaKey : e.ctrlKey

      if (modifier && e.key === 'z' && !e.shiftKey) {
        e.preventDefault()
        undo()
      } else if ((modifier && e.key === 'z' && e.shiftKey) || (modifier && e.key === 'y')) {
        e.preventDefault()
        redo()
      } else if (modifier && e.key === 'c' && selectedElementId) {
        e.preventDefault()
        copyElement(selectedElementId)
      } else if (modifier && e.key === 'x' && selectedElementId) {
        e.preventDefault()
        cutElement(selectedElementId)
      } else if (modifier && e.key === 'v') {
        e.preventDefault()
        pasteElement()
      } else if (e.key === 'Delete' && selectedElementId) {
        e.preventDefault()
        deleteElement(selectedElementId)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedElementId, undo, redo, copyElement, pasteElement, cutElement, deleteElement])

  const handleAddComponent = (type: any) => {
    const component = COMPONENT_LIBRARY.find((c) => c.type === type)
    if (!component) return

    const newElement: PageElement = {
      id: nanoid(),
      type: type,
      props: component.defaultProps,
      children: [],
    }

    addElement(newElement)
  }

  const handleSave = async () => {
    setIsSaving(true)
    try {
      await updateProject(projectId, { content: elements })
    } finally {
      setIsSaving(false)
    }
  }

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey) {
      if (e.key === 'z') {
        e.preventDefault()
        undo()
      } else if (e.key === 'y') {
        e.preventDefault()
        redo()
      } else if (e.key === 's') {
        e.preventDefault()
        handleSave()
      } else if (e.key === 'Delete') {
        e.preventDefault()
        if (selectedElementId) {
          deleteElement(selectedElementId)
        }
      }
    }
  }

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedElementId])

  return (
    <div className="flex h-svh bg-gray-100">
      {/* Component Palette */}
      <ComponentPalette
        components={COMPONENT_LIBRARY}
        onSelect={handleAddComponent}
      />

      {/* Canvas */}
      <div className="flex-1 overflow-auto">
        <div className="sticky top-0 z-50 bg-white border-b border-gray-200 p-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">Editor</h1>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={undo}
              disabled={!canUndo()}
            >
              Undo
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={redo}
              disabled={!canRedo()}
            >
              Redo
            </Button>
            <div className="border-l border-gray-300 pl-2 ml-2 flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => selectedElementId && copyElement(selectedElementId)}
                disabled={!selectedElementId}
                title="Copy (Ctrl+C)"
              >
                Copy
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => selectedElementId && cutElement(selectedElementId)}
                disabled={!selectedElementId}
                title="Cut (Ctrl+X)"
              >
                Cut
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => pasteElement()}
                title="Paste (Ctrl+V)"
              >
                Paste
              </Button>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => downloadHTML(elements, 'my-website.html')}
              title="Download HTML"
            >
              Download
            </Button>
            <Button
              size="sm"
              onClick={handleSave}
              disabled={isSaving}
            >
              {isSaving ? 'Saving...' : 'Save'}
            </Button>
          </div>
        </div>

        <div
          className="min-h-full bg-white"
          onClick={() => selectElement(null)}
        >
          {elements.length === 0 ? (
            <div className="flex items-center justify-center h-96">
              <p className="text-gray-500">
                Select a component from the left to start building
              </p>
            </div>
          ) : (
            elements.map((element) => (
              <ElementRenderer
                key={element.id}
                element={element}
                isEditing={true}
                onSelect={selectElement}
                isSelected={selectedElementId === element.id}
              />
            ))
          )}
        </div>
      </div>

      {/* Property Panel */}
      <PropertyPanel
        element={
          selectedElementId
            ? elements.find((e) => e.id === selectedElementId)
            : null
        }
        onUpdate={(props) => {
          if (selectedElementId) {
            updateElement(selectedElementId, { props })
          }
        }}
        onDelete={() => {
          if (selectedElementId) {
            deleteElement(selectedElementId)
          }
        }}
      />
    </div>
  )
}
