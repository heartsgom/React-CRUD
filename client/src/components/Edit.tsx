import { useState, useEffect } from "react" 
import axios from "axios" 
import { Link, useNavigate, useParams } from "react-router-dom"

interface Employee {
  id: number
  name: string
  email: string
  age: number
  gender: string
}

const Edit = () => {
    const [data, setData] = useState<Employee | null>(null)
    const { id } = useParams<{id: string}>()
    useEffect(()=>{
        axios.get<Employee[]>(`/api/get_id/${id}`).then((res)=>{
        console.log("Backend response:", res.data)
        if (res.data.length > 0) {
            setData(res.data[0]) // grab the first employee
        }
        })
        .catch((err)=>console.log(err))
    }, [id])

    const navigate = useNavigate()

    function handleSubmit(e: React.FormEvent<HTMLFormElement>){
    e.preventDefault()

    axios.post(`/api/edit_user/${id}`, data).then((res)=>{
        navigate('/')
        console.log(res)
    }).catch((err)=>console.log(err))
    }
  return (
    <main>
      <div className="container px-10 mx-auto">
        <div className="flex justify-center items-center pt-10">
          <h1>
            Create Entry
          </h1>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 justify-between h-[65vh]">
            <div className="grid content-evenly items-center gap-2 pb-10 flex-col">
              <div className="flex justify-between items-center">
                <label 
                  htmlFor="name" 
                  className="pl-10"
                > 
                  Name 
                </label>
                <input 
                    value={data?.name ?? ""}
                  type="text" 
                  id="name" 
                  className="text-field w-[20ch] md:w-[60ch]"
                  autoComplete="name"
                  required onChange={(e)=> setData(prev => prev ? { ...prev, name: e.target.value } : null)} 
                />
              </div>
              <div className="flex justify-between items-center">
                <label 
                  htmlFor="email" 
                  className="pl-10"
                > 
                  E-mail 
                </label>
                <input 
                    value={data?.email ?? ""}
                  type="text" 
                  id="email" 
                  className="text-field w-[20ch] md:w-[60ch]"
                  autoComplete="email"
                  required onChange={(e)=> setData(prev => prev ? { ...prev, email: e.target.value } : null)} 
                />
              </div>
              <div className="flex justify-between items-center">
                <label 
                  htmlFor="age" 
                  className="pl-10"
                > 
                  Age
                </label>
                <input 
                value={data?.age ?? ""}
                  type="text" 
                  id="age" 
                  className="text-field w-[20ch] md:w-[60ch]"
                  autoComplete="age"
                  required onChange={(e)=> setData(prev => prev ? { ...prev, age: Number(e.target.value) } : null)} 
                />
              </div>
              <div className="flex justify-between items-center">
                <label 
                  htmlFor="gender" 
                  className="pl-10"
                > 
                  Gender 
                </label>
                <input 
                value={data?.gender ?? ""}
                  type="text" 
                  id="gender" 
                  className="text-field w-[20ch] md:w-[60ch]"
                  autoComplete="gender"
                  required onChange={(e)=> setData(prev => prev ? { ...prev, gender: e.target.value } : null)} 
                />
              </div>
              
            </div>
            <div className="grid grid-cols-2 content-end">
                <a href="/" className="btn btn-outline w-full max-w-full justify-center">Cancel</a>
                <button type="submit" className="btn btn-outline w-full max-w-full">Submit</button>
            </div>
          </div>
        </form>
      </div>
    </main>
  )
}

export default Edit