import React, { useContext } from "react";
import { Link } from "react-router";
import { ContextBase } from "../../Context/ContextBase";

const Registration = () => {
    const {createUser} = useContext(ContextBase)

  const onSubmitHandler= (e)=>{

    e.preventDefault()
    const form = e.target 
    const email = form.email.value 
    const password = form.password.value
    createUser(email, password)
    .then(()=>{
      // Signed up 
    
      alert("User Created Sucessfully")
    // ...
    })
    .catch((error) => {
    console.log(error)
    // ..
  });
  }
  return (
    <div>
      <div className="hero bg-base-200 min-h-screen">
     
          <div className="card bg-base-100 w-full max-w-xl shrink-0 shadow-2xl">
            <div className="card-body">
             
                <form onSubmit={onSubmitHandler} className="fieldset">
                  <legend>
                    <h1 className="text-xl text-center">Register Now</h1>
                  </legend>
                  <label className="label w-full">Email</label>
                  <input required name="email" type="email" className="input w-full" placeholder="Email" />
                  <label className="label w-full">Password</label>
                  <input
                  required
                    name="password"
                    type="password"
                    className="input w-full"
                    placeholder="Password"
                  />
                 
                  <input type="submit" className="btn btn-neutral mt-4" value="Registration" />
                   <div>
                    Already have an account?
                    <Link to={'/login'} className="link link-hover">Login</Link>
                  </div>
                </form>
              
            </div>
          </div>
        </div>
      </div>
   
  );
};

export default Registration;
