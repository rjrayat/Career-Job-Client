import React, { Suspense } from 'react'
import UseAuth from '../../Hooks/UseAuth'
import ApplicationTable from '../MyApplication/ApplicationTable'
import PostedTable from './PostedTable'

const promiseMyJob = (email) =>{
    return fetch(`http://localhost:3000/job?email=${email}`).then(res => res.json())
}
const MyPostedJobs = () => {
    const {user} = UseAuth()
  return (
    <div>
        <Suspense fallback={<span>Loading...</span>}>
            <PostedTable promiseMyJob={promiseMyJob(user.email)}></PostedTable>
        </Suspense>
    </div>
  )
}

export default MyPostedJobs