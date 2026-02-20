import React from 'react';
import ShoppingItem from './ShoppingItem';

function ShoppingList({ items, onDeleteItem, onToggleCompleted }) {
  if (items.length === 0) {
    return (
      <div className="empty-list">
        <p>🛍️ Handlelisten din er tom</p>
        <p>Legg til noen varer for å komme i gang!</p>
      </div>
    );
  }

  // Sorter: ikke-fullførte først, deretter fullførte
  const sortedItems = [...items].sort((a, b) => {
    if (a.completed === b.completed) {
      return new Date(b.createdAt) - new Date(a.createdAt);
    }
    return a.completed - b.completed;
  });

  return (
    <div className="shopping-list">
      {sortedItems.map(item => (
        <ShoppingItem
          key={item.id}
          item={item}
          onDelete={onDeleteItem}
          onToggleCompleted={onToggleCompleted}
        />
      ))}
    </div>
  );
}

export default ShoppingList;
