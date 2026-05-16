type Filter = 'all' | 'active' | 'completed'

type SearchBarProps = {
  query: string
  filter: Filter
  onQueryChange: (query: string) => void
  onFilterChange: (filter: Filter) => void
}

export function SearchBar({
  query,
  filter,
  onQueryChange,
  onFilterChange,
}: SearchBarProps) {
  return (
    <section className="toolbar">
      <label>
        Поиск
        <input
          type="search"
          value={query}
          placeholder="Название или категория"
          onChange={(event) => onQueryChange(event.target.value)}
        />
      </label>

      <div className="filters" aria-label="Фильтр привычек">
        <button
          type="button"
          className={filter === 'all' ? 'active' : ''}
          onClick={() => onFilterChange('all')}
        >
          Все
        </button>
        <button
          type="button"
          className={filter === 'active' ? 'active' : ''}
          onClick={() => onFilterChange('active')}
        >
          Активные
        </button>
        <button
          type="button"
          className={filter === 'completed' ? 'active' : ''}
          onClick={() => onFilterChange('completed')}
        >
          Готовые
        </button>
      </div>
    </section>
  )
}
