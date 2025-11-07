import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App'
import { Login, Register } from './pages/Auth'
import Skills from './pages/Skills'
import Profile from './pages/Profile'
import Trades from './pages/Trades'
import Ratings from './pages/Ratings'
import Settings from './pages/Settings'
import AdminFinance from './pages/AdminFinance'

const router = createBrowserRouter([
	{ path: '/', element: <App /> },
	{ path: '/login', element: <Login /> },
	{ path: '/register', element: <Register /> },
	{ path: '/skills', element: <Skills /> },
	{ path: '/profile', element: <Profile /> },
	{ path: '/trades', element: <Trades /> },
	{ path: '/ratings', element: <Ratings /> },
	{ path: '/settings', element: <Settings /> },
	{ path: '/admin/finance', element: <AdminFinance /> },
])

ReactDOM.createRoot(document.getElementById('root')!).render(
	<React.StrictMode>
		<RouterProvider router={router} />
	</React.StrictMode>,
)
