import { useState } from 'react'
import Counter from './components/Counter'
import Login from './components/Login'
import CountryList from './components/CountryList';
import BookCard from './components/BookCard';
import BookList from './components/BookList';

function App() {
  return <div>
    <main className='container'>
      <h1>Hello React!</h1>
      {/* <Counter/>
      <hr/> */}
      {/* <Login/>
      <hr/> */}
      {/* <CountryList/>
      <hr/> */}
      <BookList/>
    </main>
  </div> 
}

export default App
