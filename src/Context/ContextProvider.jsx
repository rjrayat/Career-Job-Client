import React, { useEffect, useState } from 'react'
import { ContextBase } from './ContextBase'
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth'
import { auth } from '../Utility/firebase.config'
import { Navigate } from 'react-router'
import axios from 'axios';
 

const provider = new GoogleAuthProvider()

const ContextProvider = ({children}) => {
     
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
  
    const createUser = (email, password)=>{
        setLoading(true)
        return createUserWithEmailAndPassword(auth, email, password)
    }
    const signInUser = (email, password)=>{
        setLoading(true)
        return signInWithEmailAndPassword(auth, email, password)
    }

    const signOutUser = ()=>{
        signOut(auth)
    }

    const signInWithGoogle =(from)=>{
        setLoading(true)
        return signInWithPopup(auth, provider)
        .then(result=>{
            const user = result.user;
            Navigate(from)
        })
        .then(error =>{
            console.log(error)
        })
    }

    useEffect(()=>{
        const unSubscribe = onAuthStateChanged(auth, (user) =>{
            setUser(user)
            setLoading(false)
            console.log(user.email)
            if(user?.email){
                const userData = {email : user.email}
               axios.post('http://localhost:3000/jwt', userData, {
                withCredentials:true
               })
               .then(res=>{
                console.log(res.data)
               }).catch(error=> console.log(error))
                
            }
            
        })

        return ()=>{
            unSubscribe()
        }
    }, [])
    const info ={
        loading,
        createUser,
        signInUser,
        user,
        signOutUser,
        signInWithGoogle
    }
  return (
   <ContextBase value={info}>
        {children}
   </ContextBase>
  )
}

export default ContextProvider