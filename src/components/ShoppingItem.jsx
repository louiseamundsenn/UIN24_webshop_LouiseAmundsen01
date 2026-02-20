import React from 'react';

function ShoppingItem({ item, onDelete, onToggleCompleted }) {
  return (
    <div className={`shopping-item ${item.completed ? 'completed' : ''}`}>
      <div className="item-content">
        <input
          type="checkbox"
          checked={item.completed}
          onChange={() => onToggleCompleted(item.id)}
          className="item-checkbox"
        />
        <span className="item-text">{item.text}</span>
        <span className="item-date">{item.createdAt}</span>
      </div>
      <button
        onClick={() => onDelete(item.id)}
        className="delete-btn"
        title="Slett vare"
      >
        ❌
      </button>
    </div>
  );
}

export default ShoppingItem;
