import 'bootstrap/dist/css/bootstrap.min.css';
import Footer from "./components/Footer"
import Header from "./components/Header"
import Home from './pages/Home';
import './App.css'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Phone from './pages/Phone';
import Support from './pages/Support';
import Discover from './pages/Discover';
import SmartWatch from './pages/SmartWatch';
import TvSmart from './pages/TvSmart';
import Tablets from './pages/Tablets';
function App() {
 

  return (
    <>
    <BrowserRouter>
    <Header/>
    <Routes>
    <Route path = '/' element = {<Home/>}/>
    <Route path = '/phone' element = {<Phone/>}/>
    <Route path = '/tablets' element = {<Tablets/>}/>
    <Route path = '/tv' element = {<TvSmart/>}/>
    <Route path = '/watch' element = {<SmartWatch/>}/>
    <Route path = '/discover' element = {<Discover/>}/>
    <Route path = '/support' element = {<Support/>}/>

    </Routes>
    <Footer/>
    </BrowserRouter>
    </>
  )
}

export default App
