'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createProject, getProjects } from '@/app/actions/projects'
import { signOut } from '@/lib/auth-client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { useAsync } from '@/hooks/use-async'

interface User {
  id: string
  name?: string | null
  email: string
}

interface Project {
  id: string
  name: string
  description?: string | null
  createdAt: Date
  updatedAt: Date
}

export function Dashboard({ user }: { user: User }) {
  const router = useRouter()
  const [projectName, setProjectName] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { data: projects = [], mutate } = useAsync<Project[]>(
    async () => await getProjects(),
    []
  )

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!projectName.trim()) return

    setIsLoading(true)
    try {
      const projectId = await createProject(projectName)
      setProjectName('')
      mutate()
      router.push(`/editor/${projectId}`)
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogout = async () => {
    await signOut()
    router.push('/sign-in')
    router.refresh()
  }

  return (
    <main className="min-h-svh bg-gradient-to-br from-background to-muted">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground">
              Welcome back, {user.name || user.email}
            </h1>
            <p className="text-muted-foreground mt-2">
              Manage your website projects
            </p>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            Sign Out
          </Button>
        </div>

        <div className="grid gap-8 mb-12">
          <Card className="p-8">
            <h2 className="text-xl font-semibold mb-4">Create New Project</h2>
            <form onSubmit={handleCreateProject} className="flex gap-3">
              <Input
                placeholder="Project name..."
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                disabled={isLoading}
              />
              <Button
                type="submit"
                disabled={isLoading || !projectName.trim()}
              >
                {isLoading ? 'Creating...' : 'Create Project'}
              </Button>
            </form>
          </Card>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-6">Your Projects</h2>
          {projects.length === 0 ? (
            <Card className="p-12 text-center">
              <p className="text-muted-foreground mb-4">
                No projects yet. Create one to get started!
              </p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <Card
                  key={project.id}
                  className="p-6 hover:shadow-lg transition-shadow cursor-pointer"
                >
                  <Link href={`/editor/${project.id}`}>
                    <h3 className="text-lg font-semibold mb-2">
                      {project.name}
                    </h3>
                    {project.description && (
                      <p className="text-sm text-muted-foreground mb-4">
                        {project.description}
                      </p>
                    )}
                    <p className="text-xs text-muted-foreground">
                      Updated{' '}
                      {new Date(project.updatedAt).toLocaleDateString()}
                    </p>
                  </Link>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
