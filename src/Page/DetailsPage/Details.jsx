import React from 'react'
import { Link, useLoaderData } from 'react-router'

const Details = () => {
    const {_id, title} = useLoaderData()
  return (
    <div className='py-18 text-center'>
        <h1>{title}</h1>
        <Link to={`/job-apply/${_id}`}><button className='btn btn-primary'>Apply Now</button></Link>
    </div>
  )
}

export default Details