export type Habit = {
  id: number
  title: string
  category: string
  completed: boolean
}

export type Filter = 'all' | 'active' | 'completed'

export type ApiTodo = {
  id: number
  title: string
  completed: boolean
}
