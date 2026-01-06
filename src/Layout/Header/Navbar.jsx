import React, { use } from 'react'
import { Link } from 'react-router'
import { ContextBase } from '../../Context/ContextBase'

const Navbar = () => {
  const {user, signOutUser} = use(ContextBase)
  console.log(user)
  const signOutHandle =() =>{
    signOutUser()
  }
  return (
   <nav>
    <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li><Link to={'/'}>Home</Link></li>
        
      </ul>
    </div>
    <a className="btn btn-ghost text-xl">daisyUI</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      <li><Link to={'/'}>Home</Link></li>
      {
        user && <>
        <li><Link to={'/myapplication'}>My Applications</Link></li>
        <li><Link to={'/job-form'}>Job Form</Link></li>
        <li><Link to={'/my-posted-jobs'}>My Posted Jobs</Link></li>
        </>
      }
      
    </ul>
  </div>
  <div className="navbar-end">
    {
      user ? <button onClick={signOutHandle} className="btn">Logout</button> : <Link to={"/login"} className="btn">Login</Link>
    }
  </div>
</div>
   </nav>
  )
}

export default Navbar