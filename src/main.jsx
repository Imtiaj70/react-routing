import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import About from './Component/Pages/About.jsx'
import Contact from './Component/Pages/Contact.jsx'
import Home from './Component/Home.jsx'
import Layout from './Layouts/Layout.jsx'
import PlantDetails from './Component/Pages/PlantDetails.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout, // এখানে Component এর জায়গায় element ইউজ করাই ভালো
    children: [
      {
        path: '/',
        element: <Home />,
        loader: () => fetch('https://openapi.programming-hero.com/api/plants'),
      },
      {
        path: '/contact',
        element: <Contact />
      },
      {
        path: '/about',
        element: <About />
      },
      {
        path: '/plantdetails',
        Component: PlantDetails
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
