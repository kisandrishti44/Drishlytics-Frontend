import Select from '../ui/Select'

function ControllerSwitcher({ controllers, selectedId, onChange }) {
  return (
    <Select
      label="Microcontroller"
      value={selectedId || ''}
      onChange={(event) => onChange(event.target.value)}
      options={[{ value: '', label: 'Select controller' }, ...controllers.map((controller) => ({ value: controller.id, label: `${controller.name} · ${controller.location}` }))]}
    />
  )
}

export default ControllerSwitcher
