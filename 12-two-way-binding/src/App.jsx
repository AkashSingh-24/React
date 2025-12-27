import React, { useState } from 'react'

const App = () => {

  const [tittle, setTitle] = useState('')

  const submitHandler = (e) => {
    e.preventDefault()
    console.log("from submitted by", tittle)

    setTitle('')
  }
  return (
    <div>
      <form onSubmit={(e) => {
        submitHandler(e)
      }}>
      <input 
      type="text" 
      placeholder='Enter your name' 
      value={tittle} 
      onChange={(e)=>{
       setTitle(e.target.value)
      }}
      />
      <button>Submit</button>
      </form>
    </div>
  )
}

export default App