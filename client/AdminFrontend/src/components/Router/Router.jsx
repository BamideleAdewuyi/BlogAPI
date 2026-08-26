import App from '../../App'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Homepage from '../Homepage/Homepage'
import LogIn from '../LogIn/LogIn'
import Post from '../Post/Post'
import Drafts from '../Drafts/Drafts'
import WritePost from '../WritePost/WritePost'
import Draft from '../Draft/Draft'
import EditDraft from '../EditDraft/EditDraft'
import EditPost from '../EditPost/EditPost'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
        {path: "/", element: <Homepage />},
        {path: "/login", element: <LogIn />},
        {path: "/post/:postId", element: <Post />},
        {path: "/draft/:draftId", element: <Draft />},
        {path: "/drafts", element: <Drafts />},
        {path: "/writepost", element: <WritePost />},
        {path: "/editdraft/:draftId", element: <EditDraft />},
        {path: "/editpost/:postId", element: <EditPost />}
    ]
  }
])

export default router