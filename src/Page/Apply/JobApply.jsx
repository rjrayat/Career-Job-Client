import React from 'react'
import { useParams } from 'react-router'
import UseAuth from '../../Hooks/UseAuth'
import axios from 'axios';


const JobApply = () => {
  const {id: jobId} = useParams()
  const {user} = UseAuth()

  const submitHandle = (e) =>{
    e.preventDefault()
    const form = e.target 
    const github = form.github.value 
    const linkedIn = form.linkedin.value 
    const resume = form.resume.value
    const application = {
      jobId,
      applicant : user.email,
      github, 
      linkedIn,
      resume
    } 

    axios.post('http://localhost:3000/application', application)
    .then(result =>{
      console.log(result.data)
      if (result.data.insertedId){
        alert("Application Submit Success")
        form.reset()
      }
    }).catch(error => {
      console.log(error)
    })
   
  }
  return (
    <div className='py-20 max-w-7xl mx-auto place-items-center place-content-center'>
      <h1 className='my-4'>Apply Job</h1>

      <div>
        <form onSubmit={submitHandle} className='w-xs' action="">
          {/* Github */}
          <label className="input validator mt-2"> 
            <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"> 
              <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.5" fill="none" stroke="currentColor" >
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
              </g>
            </svg>
            <input type="url" required placeholder="GitHub URL" name='github'    title="Must be valid URL" />
          </label>
          {/* Linkedin */}
          <label className="input validator mt-2"> 
            <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"> 
              <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.5" fill="none" stroke="currentColor" >
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
              </g>
            </svg>
            <input type="url" required placeholder="Linkedin URL" name='linkedin'   title="Must be valid URL" />
          </label>
          {/* Twitter */}
          <label className="input validator mt-2"> 
            <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"> 
              <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.5" fill="none" stroke="currentColor" >
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
              </g>
            </svg>
            <input type="url" required placeholder="Resume" name='resume'  title="Must be valid URL" />
          </label>
          <input className='btn w-full mt-4' type="submit" value="Apply Now" />
          
        </form>
        <p className="validator-hint">Must be valid URL</p>
      </div>
    </div>
  )
}

export default JobApply