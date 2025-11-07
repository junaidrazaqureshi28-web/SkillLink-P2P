import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { api } from '../lib/api'

export default function Layout({ children }: { children: React.ReactNode }) {
	const navigate = useNavigate()
	const [notifications, setNotifications] = useState<any[]>([])
	const [unreadCount, setUnreadCount] = useState(0)
	const [isLoggedIn, setIsLoggedIn] = useState(false)

	useEffect(() => {
		checkLoginStatus()
		loadNotifications()
		// Poll for new notifications every 30 seconds
		const interval = setInterval(loadNotifications, 30000)
		return () => clearInterval(interval)
	}, [])

	async function checkLoginStatus() {
		try {
			const token = localStorage.getItem('access')
			setIsLoggedIn(!!token)
		} catch (err) {
			setIsLoggedIn(false)
		}
	}

	async function loadNotifications() {
		try {
			const { data } = await api.get('/notifications/')
			const unread = data.filter((n: any) => !n.read)
			setNotifications(unread)
			setUnreadCount(unread.length)
		} catch (err) {
			// Silently fail if notifications endpoint doesn't exist
		}
	}
	return (
		<div className="min-h-screen bg-gradient-to-br from-black via-neutral-950 to-black text-neutral-100">
			{/* Animated background gradient */}
			<div className="fixed inset-0 -z-10">
				<div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(225,29,72,0.1),transparent_50%)]" />
				<div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(225,29,72,0.05),transparent_50%)]" />
			</div>
			
			<header className="sticky top-0 z-50 border-b border-neutral-800/50 bg-black/70 backdrop-blur-xl supports-[backdrop-filter]:bg-black/50 shadow-lg shadow-black/20">
				<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
					<div className="flex h-16 items-center justify-between">
						<Link to="/" className="group inline-flex items-center gap-2.5 transition-transform hover:scale-105">
							<div className="relative">
								<div className="size-7 rounded-lg bg-gradient-to-br from-rose-600 via-rose-700 to-rose-900 shadow-lg shadow-rose-900/50" />
								<div className="absolute inset-0 rounded-lg bg-gradient-to-br from-rose-400/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
							</div>
							<span className="text-xl font-bold tracking-tight">
								<span className="bg-gradient-to-r from-white to-neutral-300 bg-clip-text text-transparent">SkillLink </span>
								<span className="text-red-700">P2P</span>
							</span>
						</Link>
						<nav className="hidden md:flex items-center gap-1">
							<NavLink 
								to="/skills" 
								className={({isActive})=>`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
									isActive
										? 'text-rose-400 bg-rose-950/30 shadow-lg shadow-rose-900/20'
										: 'text-neutral-300 hover:text-rose-400 hover:bg-neutral-900/50'
								}`}
							>
								Skills
							</NavLink>
							<NavLink 
								to="/trades" 
								className={({isActive})=>`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
									isActive
										? 'text-rose-400 bg-rose-950/30 shadow-lg shadow-rose-900/20'
										: 'text-neutral-300 hover:text-rose-400 hover:bg-neutral-900/50'
								}`}
							>
								Trades
							</NavLink>
							<NavLink 
								to="/ratings" 
								className={({isActive})=>`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
									isActive
										? 'text-rose-400 bg-rose-950/30 shadow-lg shadow-rose-900/20'
										: 'text-neutral-300 hover:text-rose-400 hover:bg-neutral-900/50'
								}`}
							>
								Ratings
							</NavLink>
							<NavLink 
								to="/profile" 
								className={({isActive})=>`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
									isActive
										? 'text-rose-400 bg-rose-950/30 shadow-lg shadow-rose-900/20'
										: 'text-neutral-300 hover:text-rose-400 hover:bg-neutral-900/50'
								}`}
							>
								Profile
							</NavLink>
						</nav>
						<div className="flex items-center gap-2">
							{/* Notifications Icon - Only show when logged in */}
							{isLoggedIn && (
								<button className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-neutral-300 hover:text-rose-400 hover:bg-neutral-900/50 transition-all relative group">
									<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
									</svg>
									{unreadCount > 0 && (
										<span className="absolute top-1 right-1 w-5 h-5 bg-rose-500 rounded-full flex items-center justify-center text-xs font-bold text-white">
											{unreadCount > 9 ? '9+' : unreadCount}
										</span>
									)}
									<div className="absolute top-full right-0 mt-2 w-64 bg-neutral-900 border border-neutral-800 rounded-lg shadow-lg p-4 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-opacity text-xs text-neutral-300 z-50">
										<p className="font-semibold text-white mb-3">Notifications</p>
										{unreadCount === 0 ? (
											<p className="text-neutral-400">No new notifications</p>
										) : (
											<div className="space-y-2 max-h-48 overflow-y-auto">
												{notifications.map((notif: any) => (
													<div key={notif.id} className="p-2 rounded bg-neutral-800/50 border border-neutral-700/50">
														<p className="text-white font-medium text-xs">{notif.title}</p>
														<p className="text-neutral-400 text-xs mt-1">{notif.message}</p>
													</div>
												))}
											</div>
										)}
									</div>
								</button>
							)}

							{/* Settings Icon - Only show when logged in */}
							{isLoggedIn && (
								<Link 
									to="/settings" 
									className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-neutral-300 hover:text-rose-400 hover:bg-neutral-900/50 transition-all"
								>
									<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
									</svg>
								</Link>
							)}

							{!isLoggedIn ? (
								<>
									<Link 
										to="/login" 
										className="hidden sm:inline-flex h-9 items-center rounded-lg border border-neutral-700/50 bg-neutral-900/50 px-4 text-sm font-medium text-neutral-200 backdrop-blur-sm transition-all hover:bg-neutral-800/80 hover:border-neutral-600 hover:scale-105"
									>
										Login
									</Link>
									<Link 
										to="/register" 
										className="inline-flex h-9 items-center rounded-lg bg-gradient-to-r from-rose-600 to-rose-700 px-4 text-sm font-semibold text-white shadow-lg shadow-rose-900/50 transition-all hover:from-rose-700 hover:to-rose-800 hover:shadow-xl hover:shadow-rose-900/60 hover:scale-105"
									>
										Get Started
									</Link>
								</>
							) : (
								<button 
									onClick={() => {
										localStorage.removeItem('access')
										localStorage.removeItem('refresh')
										setIsLoggedIn(false)
										window.location.href = '/'
									}}
									className="inline-flex h-9 items-center rounded-lg bg-gradient-to-r from-rose-600 to-rose-700 px-4 text-sm font-semibold text-white shadow-lg shadow-rose-900/50 transition-all hover:from-rose-700 hover:to-rose-800 hover:shadow-xl hover:shadow-rose-900/60 hover:scale-105"
								>
									Logout
								</button>
							)}
						</div>
					</div>
				</div>
			</header>
			<main className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
				{/* Back Button */}
				<button
					onClick={() => navigate(-1)}
					className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-lg text-neutral-300 hover:text-rose-400 hover:bg-neutral-900/50 transition-all"
				>
					<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
					</svg>
					<span className="text-sm font-medium">Back</span>
				</button>
				{children}
			</main>
			<footer className="mt-20 border-t border-neutral-800/50 bg-black/40 backdrop-blur-xl">
				<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
					<div className="flex flex-col sm:flex-row items-center justify-between gap-4">
						<div className="text-sm text-neutral-400">
							© {new Date().getFullYear()} <span className="">SkillLink </span><span className="text-red-700">P2P</span>. Built for skill trading.
						</div>
						<div className="flex items-center gap-6 text-sm text-neutral-500">
							<span>Made with ❤️ for skill exchange</span>
						</div>
					</div>
				</div>
			</footer>
		</div>
	)
}
