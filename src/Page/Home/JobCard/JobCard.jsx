import React, { use } from 'react'
import Jobs from './Jobs'

const JobCard = ({promiseJobs}) => {
  const jobs = use(promiseJobs)

  return (
    <div className='max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 py-16'>
      
        {
        jobs.map(data => <Jobs key={data._id} jobData={data}></Jobs>)
      }
    
    </div>
  )
}

export default JobCard