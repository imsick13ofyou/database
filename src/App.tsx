import { useState } from 'react'
import './App.css'
import { HabitForm } from './components/HabitForm'
import { HabitList } from './components/HabitList'
import { SearchBar } from './components/SearchBar'
import { StatsPanel } from './components/StatsPanel'

export type Habit = {
  id: number
  title: string
  category: string
  completed: boolean
}

const initialHabits: Habit[] = [
  { id: 1, title: 'Прочитать 20 страниц', category: 'Учеба', completed: true },
  { id: 2, title: 'Сделать зарядку', category: 'Здоровье', completed: false },
  { id: 3, title: 'Повторить React props', category: 'Учеба', completed: false },
]

type Filter = 'all' | 'active' | 'completed'

function App() {
  const [habits, setHabits] = useState<Habit[]>(initialHabits)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>('all')

  const addHabit = (title: string, category: string) => {
    const habit: Habit = {
      id: Date.now(),
      title,
      category,
      completed: false,
    }

    setHabits((currentHabits) => [habit, ...currentHabits])
  }

  const toggleHabit = (id: number) => {
    setHabits((currentHabits) =>
      currentHabits.map((habit) =>
        habit.id === id ? { ...habit, completed: !habit.completed } : habit,
      ),
    )
  }

  const updateHabit = (id: number, title: string, category: string) => {
    setHabits((currentHabits) =>
      currentHabits.map((habit) =>
        habit.id === id ? { ...habit, title, category } : habit,
      ),
    )
  }

  const deleteHabit = (id: number) => {
    setHabits((currentHabits) =>
      currentHabits.filter((habit) => habit.id !== id),
    )
  }

  const filteredHabits = habits.filter((habit) => {
    const matchesQuery =
      habit.title.toLowerCase().includes(query.toLowerCase()) ||
      habit.category.toLowerCase().includes(query.toLowerCase())

    if (filter === 'active') {
      return matchesQuery && !habit.completed
    }

    if (filter === 'completed') {
      return matchesQuery && habit.completed
    }

    return matchesQuery
  })

  return (
    <main className="app">
      <section className="app-header">
        <div>
          <p className="eyebrow">React mini project</p>
          <h1>Трекер привычек</h1>
        </div>
        <StatsPanel habits={habits} />
      </section>

      <HabitForm onAddHabit={addHabit} />

      <SearchBar
        query={query}
        filter={filter}
        onQueryChange={setQuery}
        onFilterChange={setFilter}
      />

      <HabitList
        habits={filteredHabits}
        onToggleHabit={toggleHabit}
        onUpdateHabit={updateHabit}
        onDeleteHabit={deleteHabit}
      />
    </main>
  )
}

export default App
