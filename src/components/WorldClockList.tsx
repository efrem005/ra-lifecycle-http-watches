import type { ClockItem } from '../types/types'
import { WorldClock } from './WorldClock'

interface WorldClockListProps {
  clocks: ClockItem[]
  onDeleteClock: (id: number) => void
}

export function WorldClockList({ clocks, onDeleteClock }: WorldClockListProps) {
  if (clocks.length === 0) {
    return (
      <div className="clock-list-empty">
        <p>Список часов пуст. Добавьте город с помощью формы выше.</p>
      </div>
    )
  }

  return (
    <div className="world-clock-list">
      {clocks.map((clock) => (
        <WorldClock
          key={clock.id}
          id={clock.id}
          name={clock.name}
          timezoneOffset={clock.timezoneOffset}
          onDelete={onDeleteClock}
        />
      ))}
    </div>
  )
}
