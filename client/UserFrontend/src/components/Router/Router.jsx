import App from '../../App'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Homepage from '../Homepage/Homepage'
import LogIn from '../LogIn/LogIn'
import CreateAccount from '../CreateAccount/CreateAccount'
import Post from '../Post/Post'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
        {path: "/", element: <Homepage />},
        {path: "/login", element: <LogIn />},
        {path: "/createaccount", element: <CreateAccount />},
        {path: "/post/:postId", element: <Post />}
    ]
  }
])

export default router