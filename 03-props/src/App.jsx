import React from 'react'
import Card from './components/ard'

const App = () => {
  return (
    <div className='parent'>
      <Card user = 'Akash' age = {23} img ='https://plus.unsplash.com/premium_photo-1728892768695-ebebed48ff90?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=73' />
      <Card user = 'Aman' age = {21} img = 'https://images.unsplash.com/photo-1762112800005-a61bacb1d15c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=686' />
      <Card user = 'Ashok' age = {23} img = 'https://plus.unsplash.com/premium_photo-1756131938894-83600503ca8b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687'/>
      
    </div>
  )
}

export default App