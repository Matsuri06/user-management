import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import UserPage from './index/UserPage'
import './App.css'
import UserDetailPage from './index/UserDetailPage'

function App() {
  

  return (
    <>
      
      <BrowserRouter>
        <div className="web">
          <Link to ="User/" className="HomeWeb">
            MyWebsite
          </Link>
          <ul>
            <li>
              {/* <Link to ="/Home" className="Home">
                Home
              </Link> */}
            </li>
            <li>
              <Link to ="/User" className="Users">
                UserPage
              </Link>
            </li>
            <li>
              <Link to ="/User" className="Detail">
                Detail
              </Link>
            </li>
          </ul>
          {/* <button className='moblie'></button> */}
        </div>

        <Routes>
          {/* <Route path="User/" element={<h1>Home</h1>} /> */}
          <Route path="/User" element={<UserPage />} />
          <Route path="/User/:id" element={<UserDetailPage />} />
        </Routes>
      </BrowserRouter>





    </>
  )
}

export default App
