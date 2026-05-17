import { HabitItem } from './HabitItem'
import type { Habit } from '../types'

type HabitListProps = {
  habits: Habit[]
  onToggleHabit: (id: number) => void
  onUpdateHabit: (id: number, title: string, category: string) => void
  onDeleteHabit: (id: number) => void
}

export function HabitList({
  habits,
  onToggleHabit,
  onUpdateHabit,
  onDeleteHabit,
}: HabitListProps) {
  if (habits.length === 0) {
    return (
      <section className="empty-state">
        <h2>Ничего не найдено</h2>
        <p>Добавьте новую привычку или измените поиск.</p>
      </section>
    )
  }

  return (
    <ul className="habit-list">
      {habits.map((habit) => (
        <HabitItem
          key={habit.id}
          habit={habit}
          onToggleHabit={onToggleHabit}
          onUpdateHabit={onUpdateHabit}
          onDeleteHabit={onDeleteHabit}
        />
      ))}
    </ul>
  )
}
