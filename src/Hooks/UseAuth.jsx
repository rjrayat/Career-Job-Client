import React, { useContext } from 'react'
import { ContextBase } from '../Context/ContextBase'

const UseAuth = () => {
    const useAuth = useContext(ContextBase)
  return useAuth
}

export default UseAuth