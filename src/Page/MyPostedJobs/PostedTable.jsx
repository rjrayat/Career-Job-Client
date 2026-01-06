import React, { use } from 'react'
import PostedRow from './PostedRow'

const PostedTable = ({promiseMyJob}) => {
      const data = use(promiseMyJob)
  return (
        <div className="overflow-x-auto">
  <table className="table">
    {/* head */}
    <thead>
      <tr>
        <th>
          <label>
            <input type="checkbox" className="checkbox" />
          </label>
        </th>
        <th>Name</th>
        <th>Job</th>
        <th>Favorite Color</th>
        <th></th>
      </tr>
    </thead>
    <tbody>
      {
        data.map((apply, index) => <PostedRow key={index} data={apply}></PostedRow>)
      }
      
     
    </tbody>
    
  </table>
</div>

  )
}

export default PostedTable