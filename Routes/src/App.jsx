import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './Components/Home';
import About from './Components/About';
import Dashboard from './Components/Dashboard';



import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Navbar from './Components/Navbar';
import Param from './Components/Param';
import Courses from './Components/Courses';
import MockTest from './Components/MockTest';
import Reports from './Components/Reports';


const router = createBrowserRouter([
  {
    path: "/",
    element: <div>
      <Navbar/>
      <Home/>
    </div>
  },
  {
    path: "/about",
    element: <div>
      <Navbar/>
      <About/>
    </div>,
  },
  {
    path: "/dashboard",
    element: <div>
      <Navbar/>
      <Dashboard/>
</div>,
children:[
  {
    path:'courses',
    element:<Courses/>
  },
  {
    path:'mock-tests',
    element:<MockTest/>
  },
  {
    path:'reports',
    element:<Reports/>
  }
]
  },
  {
    path:"/student/:id",
    element:<div>
      <Navbar/>
      <Param/>
    </div>
  }
]);

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>    
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
