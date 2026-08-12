import App from '../../App'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Homepage from '../Homepage/Homepage'
import LogIn from '../LogIn/LogIn'
import Post from '../Post/Post'
import UnpublishedPosts from '../UnpublishedPosts/UnpublishedPosts'
import WritePost from '../WritePost/WritePost'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
        {path: "/", element: <Homepage />},
        {path: "/login", element: <LogIn />},
        {path: "/post/:postId", element: <Post />},
        {path: "/unpublishedPosts", element: <UnpublishedPosts />},
        {path: "/writepost", element: <WritePost />}
    ]
  }
])

export default router