import { BrowserRouter, Routes, Route } from "react-router-dom"
import Header from "./components/Header"
import Home from "./components/Home"
import Create from "./components/Create"
import Read from "./components/Read"
import Edit from "./components/Edit"

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/create' element={<Create />} />
            <Route path='/edit/:id' element={<Edit />} />
            <Route path='/read/:id' element={<Read />} /> 
          </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
