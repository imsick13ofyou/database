import { useEffect, useState } from 'react'
import type { ApiTodo, Habit } from '../types'

type IdeasPageProps = {
  habits: Habit[]
  onAddHabit: (title: string, category: string) => void
}

const apiUrl = 'https://jsonplaceholder.typicode.com/todos?_limit=8'

export function IdeasPage({ habits, onAddHabit }: IdeasPageProps) {
  const [ideas, setIdeas] = useState<ApiTodo[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isMounted = true

    async function loadIdeas() {
      try {
        const response = await fetch(apiUrl)

        if (!response.ok) {
          throw new Error('Не удалось получить данные')
        }

        const data = (await response.json()) as ApiTodo[]

        if (isMounted) {
          setIdeas(data)
          setError('')
        }
      } catch {
        if (isMounted) {
          setError('API временно недоступен. Попробуйте обновить страницу.')
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    loadIdeas()

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <>
      <section className="page-header">
        <div>
          <h2>Идеи из API</h2>
          <p>
            Данные загружаются с JSONPlaceholder через fetch и могут быть
            добавлены в общий список привычек.
          </p>
        </div>
        <div className="summary-card">
          <span>{habits.length}</span>
          <p>привычек в списке</p>
        </div>
      </section>

      {isLoading && <p className="status-message">Загрузка идей...</p>}
      {error && <p className="status-message error">{error}</p>}

      {!isLoading && !error && (
        <ul className="idea-list">
          {ideas.map((idea) => (
            <li key={idea.id} className="idea-item">
              <div>
                <strong>{idea.title}</strong>
                <span>{idea.completed ? 'Готовая задача' : 'Можно начать'}</span>
              </div>
              <button
                type="button"
                onClick={() => onAddHabit(idea.title, 'Идея из API')}
              >
                Добавить
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
