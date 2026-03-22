import { useState } from 'react'
import { WorldClockForm } from './components/WorldClockForm'
import { WorldClockList } from './components/WorldClockList'

interface ClockItem {
  id: number
  name: string
  timezoneOffset: number
}

function App() {
  const [clocks, setClocks] = useState<ClockItem[]>([])

  const handleAddClock = (name: string, timezoneOffset: number) => {
    const newClock: ClockItem = {
      id: Date.now(),
      name,
      timezoneOffset,
    }
    setClocks((prevClocks) => [...prevClocks, newClock])
  }

  const handleDeleteClock = (id: number) => {
    setClocks((prevClocks) => prevClocks.filter((clock) => clock.id !== id))
  }

  return (
    <div className="app">
      <h1>Мировые часы</h1>
      <WorldClockForm onAddClock={handleAddClock} />
      <WorldClockList clocks={clocks} onDeleteClock={handleDeleteClock} />
    </div>
  )
}

export default App
