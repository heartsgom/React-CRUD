import { useState, useEffect } from "react"
import { Link, useParams } from "react-router-dom"
import axios from "axios"

interface Employee {
  id: string,
  name: string,
  email: string,
  age: number,
  gender: string
}

const Read = () => {
    const [data, setData] = useState<Employee[]>([])
    const { id } = useParams<{id: string}>()
    useEffect(()=>{
        axios.get<Employee[]>(`/api/get_id/${id}`).then((res)=>{
        console.log("Backend response:", res.data)
        setData(res.data)
        })
        .catch((err)=>console.log(err))
    }, [id])
  return (
    <main>
        <div className="container flex">
            <div className="">
                <h1 className=""></h1>
                <Link to ='/' className="">Back</Link>
            </div>
            <div className="">
                {data.map((employee)=>{
                    return(
                            <ul className="list-group">
                        <li className="list-group-item">
                        <b>ID: </b>
                        {employee["id"]}
                        </li>
                        <li className="list-group-item">
                        <b>Name: </b>
                        {employee["name"]}
                        </li>
                        <li className="list-group-item">
                        <b>Email: </b>
                        {employee["email"]}
                        </li>
                        <li className="list-group-item">
                        <b>Age: </b>
                        {employee["age"]}
                        </li>
                        <li className="list-group-item">
                        <b>Gender: </b>
                        {employee["gender"]}
                        </li>
                    </ul>
                    )
                })}
            </div>

        </div>
    </main>
  )
}

export default Read