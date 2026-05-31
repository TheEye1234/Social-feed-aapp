import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Feed from './component/Feed'
import CreatePost from './component/CreatePost'
import Navbar from './component/Navbar'

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<CreatePost />} />
          <Route path='/feed' element={<Feed />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App