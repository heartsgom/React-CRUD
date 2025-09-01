import { useEffect, useState } from "react"
import axios from "axios"
import { Link } from "react-router-dom"

interface Employee {
  id: string,
  name: string,
  email: string,
  age: number,
  gender: string
}

const Home = () => {
  const [data, setData] = useState<Employee[]>([])
  const [deleted, setDeleted] = useState(true)
  
  useEffect(()=>{
    if(deleted){
      setDeleted(false)
    axios.get<Employee[]>('/api/employees').then((res)=>{
      console.log("Backend response:", res.data)
      setData(res.data)
    })
    .catch((err)=>console.log(err))
  }
  }, [deleted])

  function handleDelete(id: string) {
    axios.delete(`/api/delete/${id}`).then((res)=>{
      setDeleted(true)
    }).catch((err)=>console.log(err))
  }

  return (
    <main>
      <div className="container px-10 mx-auto">
        <div className="">
          <Link to='/create' className="btn btn-outline">Add Entry</Link>
        </div>
        <div className="">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>E-mail</th>
                <th>Age</th>
                <th>Gender</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {
                data.map((employee)=>{
                  return (
                    <tr>
                      <td>{employee.id}</td>
                      <td>{employee.name}</td>
                      <td>{employee.email}</td>
                      <td>{employee.age}</td>
                      <td>{employee.gender}</td>
                      <td>
                        <Link to={`/read/${employee.id}`} className="btn mx-1">Read</Link>
                        <Link to={`/edit/${employee.id}`} className="btn mx-1">Edit</Link>
                        <button onClick={()=>handleDelete(employee.id)} className="btn mx-1">Delete</button>
                      </td>
                    </tr>
                  )
                })
              }
            </tbody>
          </table>
        </div>
      </div>
    </main>
  )
}

export default Home