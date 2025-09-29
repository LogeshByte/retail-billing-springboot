import MenuBar from './components/Menubar/MenuBar.jsx';
import { Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard/Dashboard.jsx';
import ManageCategory from './pages/ManageCategory/ManageCategory.jsx';
import ManageItems from './pages/ManageItems/ManageItems.jsx';
import ManageUsers from './pages/ManageUsers/ManageUsers.jsx';
import Explore from './pages/Explore/Explore.jsx';
import { Toaster } from 'react-hot-toast';


const App = () => {
  return (
    <div>
    <MenuBar/>
    <Toaster/>
    <Routes>
      <Route path='/dashboard' element={<Dashboard/>}/>
      <Route path="/category" element={<ManageCategory/>}/>
      <Route path="/items" element={<ManageItems/>}/>
      <Route path='/users' element={<ManageUsers/>}/>
      <Route path='/explore' element={<Explore/>}/>
      <Route path='/' element={<Dashboard/>}/>
    </Routes>
    </div>
  )
}

export default App;
