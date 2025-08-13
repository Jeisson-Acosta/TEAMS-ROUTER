import { useState } from 'react'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Home } from './pages/Home'
import { Chat } from './pages/Chat'
import { Meeting } from './pages/Meeting'
import { Comunities } from './pages/Comunities'
import { Activity } from './pages/Activity'
import { ChatSelected } from './pages/ChatSelected'

function App() {

  return (
    <section className='app'>
      <Router>
        <Routes>
          <Route index path='/' element={<Home />}/>
          <Route path='/chat' element={<Chat />}/>
          <Route path='/chat/:id' element={<ChatSelected />}/>
          <Route path='/meeting' element={<Meeting />}/>
          <Route path='/Comunities' element={<Comunities />}/>
          <Route path='/activity' element={<Activity />}/>
        </Routes>
      </Router>
      
    </section>
  )
}

export default App
