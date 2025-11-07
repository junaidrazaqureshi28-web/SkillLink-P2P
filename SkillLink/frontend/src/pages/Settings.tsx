import { useState, useEffect } from 'react'
import Layout from '../components/Layout'
import { api } from '../lib/api'

export default function Settings() {
	const [activeTab, setActiveTab] = useState('account')
	const [user, setUser] = useState<any>(null)
	const [loading, setLoading] = useState(true)
	const [theme, setTheme] = useState<'dark' | 'light'>('dark')

	useEffect(() => {
		loadUserData()
	}, [])

	async function loadUserData() {
		try {
			const { data } = await api.get('/profiles/me/')
			setUser(data.user)
		} finally {
			setLoading(false)
		}
	}

	if (loading) return <Layout><div className="p-6 text-neutral-300">Loading...</div></Layout>

	return (
		<Layout>
			<div className="max-w-4xl mx-auto">
				<h1 className="text-3xl font-bold text-white mb-8">Settings</h1>

				{/* Tabs */}
				<div className="flex gap-4 mb-6 border-b border-neutral-800">
					<button
						onClick={() => setActiveTab('account')}
						className={`px-4 py-3 font-medium transition-colors ${
							activeTab === 'account'
								? 'text-rose-400 border-b-2 border-rose-400'
								: 'text-neutral-400 hover:text-neutral-300'
						}`}
					>
						Account
					</button>
					<button
						onClick={() => setActiveTab('theme')}
						className={`px-4 py-3 font-medium transition-colors ${
							activeTab === 'theme'
								? 'text-rose-400 border-b-2 border-rose-400'
								: 'text-neutral-400 hover:text-neutral-300'
						}`}
					>
						Appearance
					</button>
				</div>

				{/* Account Tab */}
				{activeTab === 'account' && (
					<div className="rounded-lg bg-neutral-900 border border-neutral-800 p-6 space-y-6">
						<div>
							<label className="block text-sm font-medium text-neutral-300 mb-2">Username</label>
							<input
								type="text"
								value={user?.username || ''}
								disabled
								className="w-full rounded border border-neutral-700 bg-neutral-800 text-neutral-400 px-4 py-2 text-sm"
							/>
						</div>
						<div>
							<label className="block text-sm font-medium text-neutral-300 mb-2">Email</label>
							<input
								type="email"
								value={user?.email || ''}
								disabled
								className="w-full rounded border border-neutral-700 bg-neutral-800 text-neutral-400 px-4 py-2 text-sm"
							/>
						</div>
						<div>
							<label className="block text-sm font-medium text-neutral-300 mb-2">Account Status</label>
							<div className="flex items-center gap-2">
								<span className="w-3 h-3 bg-emerald-500 rounded-full"></span>
								<span className="text-neutral-300">Active</span>
							</div>
						</div>
					</div>
				)}

				{/* Appearance Tab */}
				{activeTab === 'theme' && (
					<div className="rounded-lg bg-neutral-900 border border-neutral-800 p-6 space-y-6">
						<div>
							<h2 className="text-xl font-semibold text-white mb-6">Theme & Appearance</h2>
							<p className="text-sm text-neutral-400 mb-6">Choose your preferred appearance mode</p>
							
							<div className="space-y-4">
								{/* Dark Mode */}
								<div 
									onClick={() => setTheme('dark')}
									className={`border-2 rounded-lg p-6 cursor-pointer transition-all ${
										theme === 'dark'
											? 'border-rose-600 bg-rose-900/10'
											: 'border-neutral-700 hover:border-neutral-600'
									}`}
								>
									<div className="flex items-center justify-between mb-4">
										<h3 className="text-lg font-semibold text-white">Dark Mode</h3>
										<div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
											theme === 'dark' ? 'border-rose-600' : 'border-neutral-600'
										}`}>
											{theme === 'dark' && <div className="w-3 h-3 bg-rose-600 rounded-full"></div>}
										</div>
									</div>
									<p className="text-sm text-neutral-400">Dark background with light text - Easy on the eyes</p>
									<div className="mt-4 p-4 rounded bg-neutral-800 border border-neutral-700">
										<div className="w-full h-2 bg-neutral-700 rounded mb-2"></div>
										<div className="w-3/4 h-2 bg-neutral-600 rounded"></div>
									</div>
								</div>

								{/* Light Mode */}
								<div 
									onClick={() => setTheme('light')}
									className={`border-2 rounded-lg p-6 cursor-pointer transition-all ${
										theme === 'light'
											? 'border-rose-600 bg-rose-900/10'
											: 'border-neutral-700 hover:border-neutral-600'
									}`}
								>
									<div className="flex items-center justify-between mb-4">
										<h3 className="text-lg font-semibold text-white">Light Mode</h3>
										<div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
											theme === 'light' ? 'border-rose-600' : 'border-neutral-600'
										}`}>
											{theme === 'light' && <div className="w-3 h-3 bg-rose-600 rounded-full"></div>}
										</div>
									</div>
									<p className="text-sm text-neutral-400">Light background with dark text - Bright and clean</p>
									<div className="mt-4 p-4 rounded bg-gray-100 border border-gray-300">
										<div className="w-full h-2 bg-gray-300 rounded mb-2"></div>
										<div className="w-3/4 h-2 bg-gray-400 rounded"></div>
									</div>
								</div>
							</div>
						</div>

						{/* Additional Settings */}
						<div className="border-t border-neutral-700 pt-6">
							<h3 className="text-lg font-semibold text-white mb-4">Display Options</h3>
							<div className="space-y-4">
								<label className="flex items-center gap-3 cursor-pointer">
									<input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
									<span className="text-neutral-300">Compact Mode</span>
								</label>
								<label className="flex items-center gap-3 cursor-pointer">
									<input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
									<span className="text-neutral-300">Reduce Animations</span>
								</label>
								<label className="flex items-center gap-3 cursor-pointer">
									<input type="checkbox" className="w-4 h-4 rounded" />
									<span className="text-neutral-300">High Contrast</span>
								</label>
							</div>
						</div>
					</div>
				)}
			</div>
		</Layout>
	)
}
