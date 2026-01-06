import { Suspense } from 'react'
import Hero from './Home/Hero'
import JobCard from './Home/JobCard/JobCard'

const promiseJobs = fetch('http://localhost:3000/job').then(res => res.json())
const Home = () => {
  return (

      <>
      <Hero></Hero>
      <Suspense fallback={<span>Loading...</span>}>
        <JobCard promiseJobs={promiseJobs}></JobCard>
      </Suspense>
      </>
   
  )
}

export default Home