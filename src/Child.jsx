import React from 'react'
import { useContext } from 'react'
import UserContext from './UserContex'
const Child = () => {
    const user=useContext(UserContext)
  return (
    <div>Child{user}</div>
  )
}

export default Child