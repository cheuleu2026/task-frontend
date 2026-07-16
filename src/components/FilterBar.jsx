function FilterBar({ currentFilter, onFilterChange, totalCount, activeCount, completedCount }) {
  return (
    <div className="filter-bar">
      <button
        className={currentFilter === 'TOUTES' ? 'active' : ''}
        onClick={() => onFilterChange('TOUTES')}
      >
        Toutes ({totalCount})
      </button>
      <button
        className={currentFilter === 'A_FAIRE' ? 'active' : ''}
        onClick={() => onFilterChange('A_FAIRE')}
      >
        A faire ({activeCount})
      </button>
      <button
        className={currentFilter === 'TERMINEE' ? 'active' : ''}
        onClick={() => onFilterChange('TERMINEE')}
      >
        Terminees ({completedCount})
      </button>
    </div>
  );
}

export default FilterBar;