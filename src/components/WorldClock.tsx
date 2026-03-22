import { useEffect, useState } from 'react'
import type { ClockItem } from '../types/types'

interface WorldClockProps extends ClockItem {
  onDelete: (id: number) => void
}

export function WorldClock({ id, name, timezoneOffset, onDelete }: WorldClockProps) {
  const [currentTime, setCurrentTime] = useState<Date>(new Date())

  useEffect(() => {
    // Запускаем таймер для обновления времени каждую секунду
    const timerId = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    // Функция очистки - вызывается при размонтировании компонента
    return () => {
      clearInterval(timerId)
    }
  }, [])

  // Вычисляем время для указанной временной зоны
  const getCityTime = (date: Date, offset: number): Date => {
    const utc = date.getTime() + date.getTimezoneOffset() * 60000
    return new Date(utc + offset * 3600000)
  }

  const cityTime = getCityTime(currentTime, timezoneOffset)
  const timeString = cityTime.toLocaleTimeString('ru-RU', { hour12: false })

  // Вычисляем углы для стрелок часов
  const seconds = cityTime.getSeconds()
  const minutes = cityTime.getMinutes()
  const hours = cityTime.getHours() % 12

  const secondAngle = seconds * 6 // 360 / 60 = 6 градусов на секунду
  const minuteAngle = minutes * 6 + seconds * 0.1 // 6 градусов на минуту + плавное движение
  const hourAngle = hours * 30 + minutes * 0.5 // 30 градусов на час + плавное движение

  return (
    <div className="world-clock">
      <button className="delete-btn" onClick={() => onDelete(id)} aria-label="Удалить часы">
        ×
      </button>
      <h3 className="clock-name">{name}</h3>
      <div className="clock-face">
        <div className="clock-center"></div>
        <div
          className="hand hour-hand"
          style={{ transform: `rotate(${hourAngle}deg)` }}
        ></div>
        <div
          className="hand minute-hand"
          style={{ transform: `rotate(${minuteAngle}deg)` }}
        ></div>
        <div
          className="hand second-hand"
          style={{ transform: `rotate(${secondAngle}deg)` }}
        ></div>
      </div>
      <div className="digital-time">{timeString}</div>
      <div className="timezone-info">UTC{timezoneOffset >= 0 ? '+' : ''}{timezoneOffset}</div>
    </div>
  )
}
