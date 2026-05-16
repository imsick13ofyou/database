import { useState } from 'react'

type HabitFormProps = {
  onAddHabit: (title: string, category: string) => void
}

export function HabitForm({ onAddHabit }: HabitFormProps) {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('Учеба')

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!title.trim()) {
      return
    }

    onAddHabit(title.trim(), category)
    setTitle('')
    setCategory('Учеба')
  }

  return (
    <form className="habit-form" onSubmit={handleSubmit}>
      <label>
        Привычка
        <input
          type="text"
          value={title}
          placeholder="Например: повторить лекцию"
          onChange={(event) => setTitle(event.target.value)}
        />
      </label>

      <label>
        Категория
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option>Учеба</option>
          <option>Здоровье</option>
          <option>Дом</option>
          <option>Работа</option>
        </select>
      </label>

      <button type="submit">Добавить</button>
    </form>
  )
}
