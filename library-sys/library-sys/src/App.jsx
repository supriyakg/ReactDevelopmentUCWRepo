import React, { useState } from 'react';
import NavigationBar from './components/Navbar';
import BookList from './components/BookList';
import AddBook from './components/AddBook';

function App() {
  const [books, setBooks] = useState([
    { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', year: 1925 }
  ]);

  const addBook = (newBook) => setBooks([...books, newBook]);

  return (
    <div>
      <NavigationBar />
      <AddBook onAdd={addBook} />
      <BookList books={books} />
    </div>
  );
}

export default App;
