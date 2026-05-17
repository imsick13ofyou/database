import { useState } from 'react'
import { HabitForm } from '../components/HabitForm'
import { HabitList } from '../components/HabitList'
import { SearchBar } from '../components/SearchBar'
import { StatsPanel } from '../components/StatsPanel'
import type { Filter, Habit } from '../types'

type HomePageProps = {
  habits: Habit[]
  onAddHabit: (title: string, category: string) => void
  onToggleHabit: (id: number) => void
  onUpdateHabit: (id: number, title: string, category: string) => void
  onDeleteHabit: (id: number) => void
}

export function HomePage({
  habits,
  onAddHabit,
  onToggleHabit,
  onUpdateHabit,
  onDeleteHabit,
}: HomePageProps) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>('all')

  const filteredHabits = habits.filter((habit) => {
    const normalizedQuery = query.toLowerCase()
    const matchesQuery =
      habit.title.toLowerCase().includes(normalizedQuery) ||
      habit.category.toLowerCase().includes(normalizedQuery)

    if (filter === 'active') {
      return matchesQuery && !habit.completed
    }

    if (filter === 'completed') {
      return matchesQuery && habit.completed
    }

    return matchesQuery
  })

  return (
    <>
      <section className="page-header">
        <div>
          <h2>Мои привычки</h2>
          <p>Добавляйте задачи, отмечайте прогресс и фильтруйте список.</p>
        </div>
        <StatsPanel habits={habits} />
      </section>

      <HabitForm onAddHabit={onAddHabit} />

      <SearchBar
        query={query}
        filter={filter}
        onQueryChange={setQuery}
        onFilterChange={setFilter}
      />

      <HabitList
        habits={filteredHabits}
        onToggleHabit={onToggleHabit}
        onUpdateHabit={onUpdateHabit}
        onDeleteHabit={onDeleteHabit}
      />
    </>
  )
}
