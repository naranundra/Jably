import { useId } from 'react'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

export default function SelectField({ label, value, onChange, options }) {
  const id = useId()
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger id={id} className="w-full data-[size=default]:h-11"><SelectValue /></SelectTrigger>
        <SelectContent>
          {options.map((text, i) => <SelectItem key={i} value={String(i)}>{text}</SelectItem>)}
        </SelectContent>
      </Select>
    </div>
  )
}
