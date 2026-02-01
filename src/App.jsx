import './App.css'
import { AddDetailsPage } from './components/AddDetails'
import { CheckIn } from './components/checkin'
import { ErrorPage } from './components/ErrorPage'
import { Home } from './components/Home'
import { Login } from './components/Login'
import {createBrowserRouter, RouterProvider} from "react-router-dom"
import { Security } from './components/Security'
import ProtectedRoute from './components/ProtectedRoute'


function App() {

  const router = createBrowserRouter([
      {
          path:"/login",
          element:<Login />
      },
      {
        path:"/home/:id",
        element:(
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        )
      },
      {
        path:"/home/:id/addstudent",
        element:(
          <ProtectedRoute>
            <AddDetailsPage />
          </ProtectedRoute>
        )
      },
      {
        path:"/home/checkin",
        element:(
          <ProtectedRoute>
            <CheckIn />
          </ProtectedRoute>
        )
      },
      {
         path:"/home/:id/securitydata",
         element:(
          <ProtectedRoute>
            <Security />
          </ProtectedRoute>
         )
      },
      {
        path:"*",
        element:<ErrorPage />
      }
  ])

  return <RouterProvider router={router} />
}

export default App
