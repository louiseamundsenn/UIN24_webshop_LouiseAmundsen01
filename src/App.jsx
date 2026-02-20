import React, { useState, useEffect } from 'react';
import ShoppingList from './components/ShoppingList';
import AddItemForm from './components/AddItemForm';
import './styles/App.css';

function App() {
  const [items, setItems] = useState([]);

  
  useEffect(() => {
    const savedItems = localStorage.getItem('shoppingList');
    if (savedItems) {
      setItems(JSON.parse(savedItems));
    }
  }, []);

  
  useEffect(() => {
    localStorage.setItem('shoppingList', JSON.stringify(items));
  }, [items]);

  const addItem = (itemText) => {
    const newItem = {
      id: Date.now(),
      text: itemText,
      completed: false,
      createdAt: new Date().toLocaleDateString('nb-NO')
    };
    setItems([...items, newItem]);
  };

  const deleteItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const toggleCompleted = (id) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const clearCompleted = () => {
    setItems(items.filter(item => !item.completed));
  };

  const completedCount = items.filter(item => item.completed).length;
  const totalCount = items.length;

  return (
    <div className="App">
      <header className="app-header">
        <h1>🛒 Min Handleliste</h1>
        <p>({completedCount}/{totalCount} fullført)</p>
      </header>
      
      <main className="app-main">
        <AddItemForm onAddItem={addItem} />
        <ShoppingList 
          items={items}
          onDeleteItem={deleteItem}
          onToggleCompleted={toggleCompleted}
        />
        
        {completedCount > 0 && (
          <button 
            className="clear-completed-btn"
            onClick={clearCompleted}
          >
            Fjern fullførte varer ({completedCount})
          </button>
        )}
      </main>
    </div>
  );
}

export default App;

