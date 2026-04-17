import HomePage from './pages/home'
import LibraryPage from './pages/library'
import NavBar from './components/nav'
import { BrowserRouter, Routes, Route} from 'react-router-dom'

function App() {


  return (
    <>
      <NavBar/>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<HomePage/>}/>
          <Route path='library' element={<LibraryPage/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
