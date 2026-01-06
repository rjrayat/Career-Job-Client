import React from 'react'
import { useLoaderData, useParams } from 'react-router'

const ViewPostedApplications = () => {
    const {id} = useParams()
    const data = useLoaderData()
    console.log(data)
  return (
    <div>{data.length}View Posted Applications : {id}</div>
  )
}

export default ViewPostedApplications