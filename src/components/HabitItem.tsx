import { useState } from 'react'
import type { Habit } from '../types'

type HabitItemProps = {
  habit: Habit
  onToggleHabit: (id: number) => void
  onUpdateHabit: (id: number, title: string, category: string) => void
  onDeleteHabit: (id: number) => void
}

export function HabitItem({
  habit,
  onToggleHabit,
  onUpdateHabit,
  onDeleteHabit,
}: HabitItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editedTitle, setEditedTitle] = useState(habit.title)
  const [editedCategory, setEditedCategory] = useState(habit.category)

  const saveChanges = () => {
    if (!editedTitle.trim()) {
      return
    }

    onUpdateHabit(habit.id, editedTitle.trim(), editedCategory)
    setIsEditing(false)
  }

  return (
    <li className={habit.completed ? 'habit-item completed' : 'habit-item'}>
      <input
        type="checkbox"
        checked={habit.completed}
        onChange={() => onToggleHabit(habit.id)}
        aria-label="Изменить статус привычки"
      />

      {isEditing ? (
        <div className="habit-edit">
          <input
            type="text"
            value={editedTitle}
            onChange={(event) => setEditedTitle(event.target.value)}
          />
          <select
            value={editedCategory}
            onChange={(event) => setEditedCategory(event.target.value)}
          >
            <option>Учеба</option>
            <option>Здоровье</option>
            <option>Дом</option>
            <option>Работа</option>
            <option>Идея из API</option>
          </select>
        </div>
      ) : (
        <div className="habit-info">
          <strong>{habit.title}</strong>
          <span>{habit.category}</span>
        </div>
      )}

      <div className="habit-actions">
        {isEditing ? (
          <button type="button" onClick={saveChanges}>
            Сохранить
          </button>
        ) : (
          <button type="button" onClick={() => setIsEditing(true)}>
            Изменить
          </button>
        )}
        <button
          type="button"
          className="danger"
          onClick={() => onDeleteHabit(habit.id)}
        >
          Удалить
        </button>
      </div>
    </li>
  )
}
