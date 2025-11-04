import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product }) {
  const { addItem } = useCart()

  return (
    <div className="card">
      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.title} />
      </Link>
      <div className="card-body">
        <h3 title={product.title}>{product.title}</h3>
        <p className="price">${product.price.toFixed(2)}</p>
        <p className="rating">⭐ {product.rating?.rate} ({product.rating?.count})</p>
        <button onClick={() => addItem(product)}>Ajouter au panier</button>
      </div>
    </div>
  )
}
