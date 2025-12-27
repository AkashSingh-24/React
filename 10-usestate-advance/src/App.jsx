import React, { useState } from 'react'

const App = () => {

  const [num, setNum] = useState([10,30,40])

  const btnClicket = () => {
  const newNum = [...num]
  newNum.push(99)

  setNum(newNum)
  }

  return (
    <div>
 <h1>{num}</h1>
 <button onClick={btnClicket}>click</button>
    </div>
  )
}

export default App