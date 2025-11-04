import React from 'react'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { items, removeItem, decrease, increase, clear } = useCart()
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0)

  if (items.length === 0)
    return (
      <div className="cart-page">
        <h2>🛒 Votre panier</h2>
        <p>Votre panier est vide pour l’instant.</p>
      </div>
    )

  return (
    <div className="cart-page">
      <h2>🛍️ Mon panier</h2>
      <ul className="cart-list">
        {items.map(i => (
          <li key={i.id} className="cart-item">
            <img src={i.image} alt={i.title} />
            <div className="cart-info">
              <h4>{i.title}</h4>
              <p className="price">${i.price.toFixed(2)}</p>
              <div className="quantity">
                <button className="qty-btn" onClick={() => decrease(i.id)}>-</button>
                <span>{i.qty}</span>
                <button className="qty-btn" onClick={() => increase(i.id)}>+</button>
              </div>
            </div>
            <button className="remove-btn" onClick={() => removeItem(i.id)}>❌</button>
          </li>
        ))}
      </ul>
      <div className="cart-footer">
        <h3>Total : <span>${total.toFixed(2)}</span></h3>
        <button className="clear-btn" onClick={clear}>Vider le panier</button>
        <button className="checkout-btn">Passer la commande</button>
      </div>
    </div>
  )
}
