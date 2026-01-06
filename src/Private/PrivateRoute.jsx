import React, { useContext } from 'react'
import { ContextBase } from '../Context/ContextBase'
import { Navigate, useLocation } from 'react-router'

const PrivateRoute = ({children}) => {
    const {user, loading} = useContext(ContextBase)
    const location = useLocation()
    if(loading){
      return <span className="loading loading-spinner loading-xl"></span>
    }
    if (!user){
        return <Navigate to='/login' state={location.pathname}></Navigate>
        
    }
  return children
}

export default PrivateRoute