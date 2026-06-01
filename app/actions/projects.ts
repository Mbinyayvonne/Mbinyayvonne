'use server'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { projects, pages } from '@/lib/db/schema'
import { eq, and, desc } from 'drizzle-orm'
import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { nanoid } from 'nanoid'

async function getUserId() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error('Unauthorized')
  return session.user.id
}

export async function createProject(name: string, description?: string) {
  const userId = await getUserId()
  const projectId = nanoid()

  await db.insert(projects).values({
    id: projectId,
    userId,
    name,
    description,
    content: {},
  })

  revalidatePath('/dashboard')
  return projectId
}

export async function getProjects() {
  const userId = await getUserId()
  return db
    .select()
    .from(projects)
    .where(eq(projects.userId, userId))
    .orderBy(desc(projects.createdAt))
}

export async function getProject(projectId: string) {
  const userId = await getUserId()
  const [project] = await db
    .select()
    .from(projects)
    .where(and(eq(projects.id, projectId), eq(projects.userId, userId)))

  if (!project) throw new Error('Project not found')
  return project
}

export async function updateProject(projectId: string, data: { name?: string; description?: string; content?: any }) {
  const userId = await getUserId()
  await db
    .update(projects)
    .set(data)
    .where(and(eq(projects.id, projectId), eq(projects.userId, userId)))

  revalidatePath(`/editor/${projectId}`)
  return data
}

export async function deleteProject(projectId: string) {
  const userId = await getUserId()
  await db
    .delete(projects)
    .where(and(eq(projects.id, projectId), eq(projects.userId, userId)))

  revalidatePath('/dashboard')
}

export async function createPage(projectId: string, name: string, slug: string) {
  const userId = await getUserId()
  const pageId = nanoid()

  // Verify user owns this project
  const [project] = await db
    .select()
    .from(projects)
    .where(and(eq(projects.id, projectId), eq(projects.userId, userId)))

  if (!project) throw new Error('Project not found')

  await db.insert(pages).values({
    id: pageId,
    projectId,
    userId,
    name,
    slug,
    content: [],
  })

  revalidatePath(`/editor/${projectId}`)
  return pageId
}

export async function getPages(projectId: string) {
  const userId = await getUserId()
  return db
    .select()
    .from(pages)
    .where(and(eq(pages.projectId, projectId), eq(pages.userId, userId)))
    .orderBy(pages.createdAt)
}

export async function updatePage(pageId: string, data: { name?: string; content?: any }) {
  const userId = await getUserId()
  const [page] = await db
    .select()
    .from(pages)
    .where(eq(pages.id, pageId))

  if (page?.userId !== userId) throw new Error('Unauthorized')

  await db.update(pages).set(data).where(eq(pages.id, pageId))

  revalidatePath(`/editor/${page.projectId}`)
  return data
}
