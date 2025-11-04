import React, { useState, useMemo } from 'react'
import { fetchProducts, fetchCategories } from '../api/fakestore'
import useFetch from '../hooks/useFetch'
import ProductCard from './ProductCard'
import Filters from './Filters'

export default function ProductList() {
  const { data: products, loading, error } = useFetch(fetchProducts, [])
  const { data: categories } = useFetch(fetchCategories, [])

  const [selectedCategory, setSelectedCategory] = useState(null)
  const [sortBy, setSortBy] = useState('')
  const [search, setSearch] = useState('')

  const displayed = useMemo(() => {
    if (!products) return []
    let res = [...products]

    if (selectedCategory) res = res.filter(p => p.category === selectedCategory)
    if (search) res = res.filter(p => p.title.toLowerCase().includes(search.toLowerCase()))

    if (sortBy === 'price-asc') res.sort((a, b) => a.price - b.price)
    if (sortBy === 'price-desc') res.sort((a, b) => b.price - a.price)
    if (sortBy === 'rating-desc') res.sort((a, b) => b.rating?.rate - a.rating?.rate)

    return res
  }, [products, selectedCategory, sortBy, search])

  if (loading) return <p>Chargement...</p>
  if (error) return <p>Erreur : {error.message}</p>

  return (
    <div>
      <h1>Produits</h1>
      <Filters
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        sortBy={sortBy}
        setSortBy={setSortBy}
        search={search}
        setSearch={setSearch}
      />
      <div className="grid">
        {displayed.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  )
}
