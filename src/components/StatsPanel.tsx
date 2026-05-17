import type { Habit } from '../types'

type StatsPanelProps = {
  habits: Habit[]
}

export function StatsPanel({ habits }: StatsPanelProps) {
  const completedCount = habits.filter((habit) => habit.completed).length
  const activeCount = habits.length - completedCount

  return (
    <div className="stats-panel">
      <div>
        <span>{habits.length}</span>
        <p>всего</p>
      </div>
      <div>
        <span>{activeCount}</span>
        <p>активно</p>
      </div>
      <div>
        <span>{completedCount}</span>
        <p>готово</p>
      </div>
    </div>
  )
}
