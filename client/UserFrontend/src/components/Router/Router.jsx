import App from '../../App'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Homepage from '../Homepage/Homepage'
import LogIn from '../LogIn/LogIn'
import CreateAccount from '../CreateAccount/CreateAccount'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
        {path: "/", element: <Homepage />},
        {path: "/login", element: <LogIn />},
        {path: "/createaccount", element: <CreateAccount />}
    ]
  }
])

export default router