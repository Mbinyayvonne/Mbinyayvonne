import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface ContactField {
  name: string
  label: string
  type: 'text' | 'email' | 'textarea' | 'phone'
  required?: boolean
}

interface ContactSectionProps {
  title?: string
  fields?: ContactField[]
  submitButtonText?: string
}

export function ContactSection({
  title = 'Get in Touch',
  fields = [
    { name: 'name', label: 'Name', type: 'text', required: true },
    { name: 'email', label: 'Email', type: 'email', required: true },
    { name: 'message', label: 'Message', type: 'textarea', required: true },
  ],
  submitButtonText = 'Send Message',
}: ContactSectionProps) {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4">{title}</h2>
        <p className="text-center text-gray-600 mb-12">
          We&apos;d love to hear from you. Send us a message!
        </p>

        <form className="space-y-6">
          {fields.map((field) => (
            <div key={field.name}>
              <Label htmlFor={field.name}>{field.label}</Label>
              {field.type === 'textarea' ? (
                <textarea
                  id={field.name}
                  className="w-full p-3 border border-gray-300 rounded-lg mt-2"
                  rows={5}
                  required={field.required}
                />
              ) : (
                <Input
                  id={field.name}
                  type={field.type}
                  className="mt-2"
                  required={field.required}
                />
              )}
            </div>
          ))}
          <Button type="submit" className="w-full">
            {submitButtonText}
          </Button>
        </form>
      </div>
    </section>
  )
}
