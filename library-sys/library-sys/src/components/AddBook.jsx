import React, { useState } from 'react';

function AddBook({ onAdd }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [year, setYear] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page reload

    if (!title.trim() || !author.trim() || !year.trim()) {
      alert('Please fill in all fields');
      return;
    }

    // Pass book to App
    onAdd({ title, author, year: parseInt(year) });

    // Clear form
    setTitle('');
    setAuthor('');
    setYear('');
  };

  return (
    <div className="container mt-4">
      <h3>Add a New Book</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Book Title"
          className="form-control my-2"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Author"
          className="form-control my-2"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
        <input
          type="number"
          placeholder="Year"
          className="form-control my-2"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          Add Book
        </button>
      </form>
    </div>
  );
}

export default AddBook;

