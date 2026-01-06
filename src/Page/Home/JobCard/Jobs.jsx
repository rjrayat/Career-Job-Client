import React from 'react'
import { Link } from 'react-router'
const Jobs = ({jobData}) => {
    const {_id, requirements, company_logo, company, location, title, category, description,applicationDeadline} = jobData
  return (
    <div className="bg-base-100  shadow-sm p-4 rounded-lg">
        <div className='flex items-center gap-2'>
            <img src={company_logo} alt="Shoes" className='h-16' />
            <div>
                <h2 className='font-bold'>{company}</h2>
                <p className='text-xs'>{location}</p>
            </div>
        </div>
  <div className="">
    <h2 className="card-title pt-4">
      {title}
      <div className="badge badge-primary">{category}</div>
      
    </h2>
    <p className='pt-2'>{description}</p>
    <p className='text-xs mt-4'>Deadline: {applicationDeadline}</p>
    <div className="card-actions justify-start mt-4">
      {
        requirements.map(r => <div className="badge badge-outline">{r}</div>)
      }
    </div>

    <div className='flex justify-end mt-4'>
      <Link to={`/details/${_id}`}><button className='btn btn-primary'>Apply Now</button></Link>
    </div>
  </div>
</div>
  )
}

export default Jobs