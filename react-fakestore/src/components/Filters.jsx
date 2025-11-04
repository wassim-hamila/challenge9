import React from 'react'

export default function Filters({ categories, selectedCategory, setSelectedCategory, sortBy, setSortBy, search, setSearch }) {
  return (
    <div className="filters">
      <div className="cats">
        <button onClick={() => setSelectedCategory(null)} className={!selectedCategory ? 'active' : ''}>All</button>
        {categories?.map(cat => (
          <button key={cat} onClick={() => setSelectedCategory(cat)} className={selectedCategory === cat ? 'active' : ''}>
            {cat}
          </button>
        ))}
      </div>

      <div className="controls">
        <label>
          Sort :
          <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
            <option value="">Select</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="rating-desc">Rating: high to low</option>
          </select>
        </label>

        <input
          placeholder="Search..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>
    </div>
  )
}
