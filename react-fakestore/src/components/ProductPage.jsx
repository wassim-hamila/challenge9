import React from 'react'
import { useParams } from 'react-router-dom'
import { fetchProduct } from '../api/fakestore'
import useFetch from '../hooks/useFetch'
import { useCart } from '../context/CartContext'

export default function ProductPage() {
  const { id } = useParams()
  const { data: product, loading, error } = useFetch(() => fetchProduct(id), [id])
  const { addItem } = useCart()

  if (loading) return <p>Chargement...</p>
  if (error) return <p>Erreur: {error.message}</p>

  return (
    <div className="product-page">
      <img src={product.image} alt={product.title} />
      <div>
        <h2>{product.title}</h2>
        <p>{product.description}</p>
        <p>Prix: ${product.price}</p>
        <p>⭐ {product.rating?.rate} ({product.rating?.count})</p>
        <button onClick={() => addItem(product)}>Ajouter au panier</button>
      </div>
    </div>
  )
}
