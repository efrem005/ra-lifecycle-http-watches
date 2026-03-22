import { useState, type ChangeEvent } from 'react'

interface WorldClockFormProps {
  onAddClock: (name: string, timezoneOffset: number) => void
}

export function WorldClockForm({ onAddClock }: WorldClockFormProps) {
  const [name, setName] = useState<string>('')
  const [timezoneOffset, setTimezoneOffset] = useState<number>(0)

  const handleSubmit = (e: ChangeEvent<HTMLFormElement>) => {
    e.preventDefault()

    // Проверка на пустое название или пробелы
    if (!name.trim()) return
    if (timezoneOffset < -12 || timezoneOffset > 14) {
      alert('Временная зона должна быть числом от -12 до +14')
      return
    }

    onAddClock(name.trim(), timezoneOffset)
    setName('')
    setTimezoneOffset(0)
  }

  const handleNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value)
  }

  const handleTimezoneChange = (e: ChangeEvent<HTMLInputElement>) => {
    setTimezoneOffset(Number(e.target.value))
  }

  return (
    <form className="world-clock-form" onSubmit={handleSubmit}>
      <h2>Добавить часы</h2>
      <div className="form-group">
        <label htmlFor="city-name">Название города</label>
        <input
          id="city-name"
          type="text"
          value={name}
          onChange={handleNameChange}
          placeholder="Например: Нью-Йорка"
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="timezone">Временная зона (смещение от UTC)</label>
        <input
          id="timezone"
          type="number"
          step="0.5"
          min="-12"
          max="14"
          value={timezoneOffset}
          onChange={handleTimezoneChange}
          required
        />
      </div>
      <button type="submit">Добавить</button>
    </form>
  )
}
