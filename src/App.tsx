import { useEffect, useState } from 'react'
import { NavLink, Route, Routes } from 'react-router-dom'
import './App.css'
import { HomePage } from './pages/HomePage'
import { IdeasPage } from './pages/IdeasPage'
import type { Habit } from './types'

const initialHabits: Habit[] = [
  { id: 1, title: 'Прочитать 20 страниц', category: 'Учеба', completed: true },
  { id: 2, title: 'Сделать зарядку', category: 'Здоровье', completed: false },
  { id: 3, title: 'Повторить React props', category: 'Учеба', completed: false },
]

const storageKey = 'habit-tracker-items'

function App() {
  const [habits, setHabits] = useState<Habit[]>(() => {
    const savedHabits = localStorage.getItem(storageKey)

    if (!savedHabits) {
      return initialHabits
    }

    try {
      return JSON.parse(savedHabits) as Habit[]
    } catch {
      return initialHabits
    }
  })

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(habits))
  }, [habits])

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

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">React mini project</p>
          <h1>Трекер привычек</h1>
        </div>

        <nav className="nav">
          <NavLink to="/">Мои привычки</NavLink>
          <NavLink to="/ideas">Идеи из API</NavLink>
        </nav>
      </header>

      <main className="app">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                habits={habits}
                onAddHabit={addHabit}
                onToggleHabit={toggleHabit}
                onUpdateHabit={updateHabit}
                onDeleteHabit={deleteHabit}
              />
            }
          />
          <Route
            path="/ideas"
            element={<IdeasPage habits={habits} onAddHabit={addHabit} />}
          />
        </Routes>
      </main>
    </div>
  )
}

export default App
