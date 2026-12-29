import { useState } from 'react'
import Person from './components/Person'
import Header from './components/Header'
import Footer from './components/Footer'

function App() {
  return (
    <div>
      <Header/>
      <main>
        <h1>Hello, React!</h1>
        <p>This is my very first react application.</p>
        <hr/>
        <Person/>
      </main>
      <Footer/>
    </div>
  )
}

export default App
