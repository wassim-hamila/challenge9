import React, { createContext, useContext, useReducer } from 'react'

const CartContext = createContext()

const initialState = { items: [] }

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find(i => i.id === action.payload.id)
      if (existing) {
        return {
          ...state,
          items: state.items.map(i =>
            i.id === action.payload.id ? { ...i, qty: i.qty + 1 } : i
          )
        }
      }
      return { ...state, items: [...state.items, { ...action.payload, qty: 1 }] }
    }

    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter(i => i.id !== action.payload) }

    case 'DECREASE_ITEM':
      return {
        ...state,
        items: state.items
          .map(i => i.id === action.payload ? { ...i, qty: i.qty - 1 } : i)
          .filter(i => i.qty > 0)
      }

    case 'INCREASE_ITEM':
      return {
        ...state,
        items: state.items.map(i =>
          i.id === action.payload ? { ...i, qty: i.qty + 1 } : i
        )
      }

    case 'CLEAR':
      return initialState

    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  const addItem = product => dispatch({ type: 'ADD_ITEM', payload: product })
  const removeItem = id => dispatch({ type: 'REMOVE_ITEM', payload: id })
  const decrease = id => dispatch({ type: 'DECREASE_ITEM', payload: id })
  const increase = id => dispatch({ type: 'INCREASE_ITEM', payload: id })
  const clear = () => dispatch({ type: 'CLEAR' })

  return (
    <CartContext.Provider value={{ ...state, addItem, removeItem, decrease, increase, clear }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
