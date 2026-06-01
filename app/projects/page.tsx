'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { nanoid } from 'nanoid'

const DEMO_PROJECTS = [
  {
    id: 'demo-1',
    name: 'Sample Website',
    description: 'A beautiful landing page template',
    created: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toLocaleDateString(),
  },
  {
    id: 'demo-2',
    name: 'Portfolio Site',
    description: 'Showcase your work and skills',
    created: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toLocaleDateString(),
  },
]

export default function ProjectsPage() {
  const router = useRouter()
  const [projects] = useState(DEMO_PROJECTS)

  const handleCreateProject = () => {
    const projectId = nanoid()
    localStorage.setItem(`project-${projectId}`, JSON.stringify({
      id: projectId,
      name: 'Untitled Project',
      created: new Date().toLocaleDateString(),
    }))
    router.push('/builder')
  }

  const handleOpenProject = () => {
    router.push('/builder')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Website Builder</h1>
          <p className="text-gray-600 mt-2">Create stunning websites without coding</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        {/* Create New Project */}
        <div className="mb-12">
          <Button
            size="lg"
            onClick={handleCreateProject}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            + Create New Project
          </Button>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-6"
            >
              <div className="w-full h-40 bg-gradient-to-br from-slate-900 to-slate-700 rounded mb-4 flex items-center justify-center">
                <span className="text-white text-2xl">Website</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {project.name}
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                {project.description}
              </p>
              <p className="text-xs text-gray-500 mb-4">
                Created: {project.created}
              </p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={handleOpenProject}
                  className="flex-1"
                >
                  Edit
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    const link = document.createElement('a')
                    link.href = `/preview/${project.id}`
                    link.target = '_blank'
                    link.click()
                  }}
                  className="flex-1"
                >
                  Preview
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Getting Started */}
        <div className="mt-16 bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Getting Started
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                1. Create Project
              </h3>
              <p className="text-gray-600">
                Click &quot;Create New Project&quot; to start a new website
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                2. Design
              </h3>
              <p className="text-gray-600">
                Use the component palette to add and customize sections
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                3. Export
              </h3>
              <p className="text-gray-600">
                Download as HTML or share your website with others
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
