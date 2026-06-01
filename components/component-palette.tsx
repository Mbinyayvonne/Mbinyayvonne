import { EditableComponent } from '@/lib/editor-types'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'

interface ComponentPaletteProps {
  components: EditableComponent[]
  onSelect: (type: string) => void
}

export function ComponentPalette({
  components,
  onSelect,
}: ComponentPaletteProps) {
  const groupedComponents = components.reduce(
    (acc, component) => {
      if (!acc[component.category]) {
        acc[component.category] = []
      }
      acc[component.category].push(component)
      return acc
    },
    {} as Record<string, EditableComponent[]>
  )

  return (
    <aside className="w-64 border-r border-gray-200 bg-white flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-bold">Components</h2>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-6">
          {Object.entries(groupedComponents).map(([category, comps]) => (
            <div key={category}>
              <h3 className="text-sm font-semibold text-gray-600 uppercase mb-3">
                {category}
              </h3>
              <div className="space-y-2">
                {comps.map((component) => (
                  <Button
                    key={component.type}
                    onClick={() => onSelect(component.type)}
                    variant="outline"
                    className="w-full justify-start text-left"
                    size="sm"
                  >
                    <span className="mr-2">{component.icon}</span>
                    {component.name}
                  </Button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </aside>
  )
}
