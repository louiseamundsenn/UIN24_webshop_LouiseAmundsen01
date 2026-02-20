import React, { useState } from 'react';

function AddItemForm({ onAddItem }) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onAddItem(inputValue.trim());
      setInputValue('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-item-form">
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Legg til ny vare..."
        className="add-item-input"
        maxLength={100}
      />
      <button type="submit" className="add-item-btn">
        Legg til
      </button>
    </form>
  );
}

export default AddItemForm;
