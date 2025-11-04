import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Header() {
  const { items } = useCart()
  const count = items.reduce((sum, item) => sum + item.qty, 0)

  return (
    <header className="header">
      <Link to="/" className="logo">Shop</Link>
      <nav>
        <Link to="/cart" className="cart">🛒 Panier ({count})</Link>
      </nav>
    </header>
  )
}
