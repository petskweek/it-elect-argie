import React from 'react'

function Cart({ items = [], onRemove = () => {} }) {
  if (!items.length) {
    return <p className="text-center text-gray-600">Order declined. Cart is Empty</p>;
  }

  return (

<div className="cart-items-grid">
      {items.map((p, i) => (
        <div
          key={i}
          className="cart-item"
        >
          {p.images && p.images[0] && (
            <img
              src={p.images[0]}
              alt={p.title}
            />
          )}
          <div className="text-center flex-1">
            <div className="font-medium text-gray-800">{p.title}</div>
            <div className="text-gray-500 mt-1">${p.price}</div>
          <button
            onClick={() => onRemove(i)}
            className="mt-3 px-4 py-2 w-full rounded-lg bg-red-500 text-white text-sm font-medium hover:bg-red-600 active:scale-95 transition cursor-pointer"
          >
            Remove
          </button>
        </div>
      </div>
      ))}
    </div>


  )
}

export default Cart