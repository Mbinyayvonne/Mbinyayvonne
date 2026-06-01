import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { headers } from 'next/headers'
import { Editor } from '@/components/editor'
import { getProject } from '@/app/actions/projects'

export default async function EditorPage({
  params,
}: {
  params: { projectId: string }
}) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) {
    redirect('/sign-in')
  }

  const project = await getProject(params.projectId)

  return (
    <Editor
      projectId={params.projectId}
      initialElements={project.content as any}
    />
  )
}
