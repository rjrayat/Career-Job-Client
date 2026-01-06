import  { use } from 'react'
import TableRow from './TableRow'

const ApplicationTable = ({promiseApplication}) => {
  const data = use(promiseApplication)
  console.log(data)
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
        data.map((apply, index) => <TableRow key={index} data={apply}></TableRow>)
      }
      
     
    </tbody>
    
  </table>
</div>
  )
}

export default ApplicationTable