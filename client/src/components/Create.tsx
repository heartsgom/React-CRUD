import { useState } from "react" 
import axios from "axios" 
import { useNavigate } from "react-router-dom"


const Create = () => {
const[values, setValues] = useState({
    name: '',
    email:'',
    gender:'',
    age:''
  })

const navigate = useNavigate()

function handleSubmit(e: React.FormEvent<HTMLFormElement>){
  e.preventDefault()

  axios.post('/api/add_user', values).then((res)=>{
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
                  type="text" 
                  id="name" 
                  className="text-field w-[20ch] md:w-[60ch]"
                  autoComplete="name"
                  required onChange={(e)=> setValues({...values, name: e.target.value})} 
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
                  type="text" 
                  id="email" 
                  className="text-field w-[20ch] md:w-[60ch]"
                  autoComplete="email"
                  required onChange={(e)=> setValues({...values, email: e.target.value})} 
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
                  type="text" 
                  id="age" 
                  className="text-field w-[20ch] md:w-[60ch]"
                  autoComplete="age"
                  required onChange={(e)=> setValues({...values, age: e.target.value})} 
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
                  type="text" 
                  id="gender" 
                  className="text-field w-[20ch] md:w-[60ch]"
                  autoComplete="gender"
                  required onChange={(e)=> setValues({...values, gender: e.target.value})} 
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

export default Create