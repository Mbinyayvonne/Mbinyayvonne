import { PageElement } from '@/lib/editor-types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'

interface PropertyPanelProps {
  element: PageElement | null | undefined
  onUpdate: (props: Record<string, any>) => void
  onDelete: () => void
}

export function PropertyPanel({
  element,
  onUpdate,
  onDelete,
}: PropertyPanelProps) {
  if (!element) {
    return (
      <aside className="w-80 border-l border-gray-200 bg-white flex flex-col p-4">
        <p className="text-sm text-gray-500">Select a component to edit</p>
      </aside>
    )
  }

  const handlePropChange = (key: string, value: any) => {
    onUpdate({
      ...element.props,
      [key]: value,
    })
  }

  return (
    <aside className="w-80 border-l border-gray-200 bg-white flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-bold">Properties</h2>
        <p className="text-xs text-gray-500 mt-1">
          Editing: {element.type}
        </p>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-4">
          {Object.entries(element.props).map(([key, value]) => {
            if (typeof value === 'object' && value !== null) {
              return null // Skip complex objects for now
            }

            return (
              <div key={key}>
                <Label className="text-sm font-medium capitalize">
                  {key.replace(/([A-Z])/g, ' $1')}
                </Label>
                {typeof value === 'boolean' ? (
                  <input
                    type="checkbox"
                    checked={value}
                    onChange={(e) =>
                      handlePropChange(key, e.target.checked)
                    }
                    className="mt-2 w-4 h-4"
                  />
                ) : (
                  <Input
                    value={value || ''}
                    onChange={(e) =>
                      handlePropChange(
                        key,
                        isNaN(Number(e.target.value))
                          ? e.target.value
                          : Number(e.target.value)
                      )
                    }
                    className="mt-2"
                  />
                )}
              </div>
            )
          })}
        </div>
      </ScrollArea>

      <div className="p-4 border-t border-gray-200">
        <Button
          variant="destructive"
          size="sm"
          className="w-full"
          onClick={onDelete}
        >
          Delete Component
        </Button>
      </div>
    </aside>
  )
}
