import App from '../../App'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Homepage from '../Homepage/Homepage'
import LogIn from '../LogIn/LogIn'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
        {path: "/", element: <Homepage />},
        {path: "/login", element: <LogIn />},
    ]
  }
])

export default router