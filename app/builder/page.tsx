'use client'

import { useEffect, useState } from 'react'
import { Editor } from '@/components/editor'
import { useEditorStore } from '@/lib/editor-store'

export default function BuilderPage() {
  const [mounted, setMounted] = useState(false)
  const initializeStore = useEditorStore((state) => state.initialize)

  useEffect(() => {
    // Initialize with default blank page
    initializeStore('demo-project', {
      id: 'page-1',
      name: 'My Website',
      elements: [
        {
          id: 'hero-1',
          type: 'hero',
          props: {
            title: 'Build Amazing Websites',
            subtitle: 'Create stunning websites with drag-and-drop simplicity',
            ctaText: 'Get Started',
          },
        },
      ],
    })
    setMounted(true)
  }, [initializeStore])

  if (!mounted) return <div className="w-full h-screen bg-background" />

  return <Editor projectId="demo-project" />
}
