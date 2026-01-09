import React, { Suspense } from 'react'
import ApplicationState from './ApplicationState'
import ApplicationTable from './ApplicationTable'
import UseAuth from '../../Hooks/UseAuth'

const promiseApplication = email=> {
  return fetch(`http://localhost:3000/user-application?email=${email}`, {
    credentials:'include'
  }).then(res => res.json())
}
const MyApplication = () => {
  const {user} = UseAuth()
  return (
    <div className='max-w-7xl mx-auto place-content-center  py-20 flex justify-center'>
        <div>
            <ApplicationState></ApplicationState>
           <Suspense fallback={<span>Loading...</span>}>
              <ApplicationTable promiseApplication={promiseApplication(user.email)}></ApplicationTable>
           </Suspense>
        </div>
    </div>
  )
}

export default MyApplication