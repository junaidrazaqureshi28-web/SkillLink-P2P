import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Layout from '../components/Layout'
import { api } from '../lib/api'

function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
	return (
		<div className="relative">
			<input 
				{...props} 
				className={`w-full rounded-xl border border-neutral-700/50 bg-neutral-950/50 backdrop-blur-sm text-neutral-100 px-4 py-3.5 text-sm shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-rose-600/50 focus:border-rose-600/50 hover:border-neutral-600 ${props.className||''}`} 
			/>
		</div>
	)
}

export function Login() {
	const [username, setUsername] = useState('')
	const [password, setPassword] = useState('')
	const [error, setError] = useState('')
	const [loading, setLoading] = useState(false)
	const navigate = useNavigate()

	async function submit(e: React.FormEvent) {
		e.preventDefault()
		setError('')
		setLoading(true)
		try {
			const { data } = await api.post('/auth/token/', { username, password })
			localStorage.setItem('access', data.access)
			localStorage.setItem('refresh', data.refresh)
			navigate('/skills')
		} catch (err: any) {
			setError(err?.response?.data?.detail || 'Login failed. Please check your credentials.')
		} finally {
			setLoading(false)
		}
	}

	return (
		<Layout>
			<div className="mx-auto max-w-md">
				<div className="relative overflow-hidden rounded-3xl border border-neutral-800/50 bg-gradient-to-br from-neutral-900/80 to-neutral-950/80 backdrop-blur-xl p-8 shadow-2xl">
					{/* Decorative gradient */}
					<div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-rose-600/10 blur-3xl" />
					<div className="absolute -left-20 -bottom-20 h-40 w-40 rounded-full bg-rose-400/10 blur-3xl" />
					
					<div className="relative z-10">
						<div className="mb-8 text-center">
							<div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-600 to-rose-800 shadow-lg shadow-rose-900/50 mb-4">
								<svg className="h-7 w-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
								</svg>
							</div>
							<h2 className="text-3xl font-bold text-white mb-2">Welcome back</h2>
							<p className="text-neutral-400">Sign in to your account</p>
						</div>
						
						<form onSubmit={submit} className="space-y-5">
							<div>
								<label className="block text-sm font-medium text-neutral-300 mb-2">Username</label>
								<TextInput placeholder="Enter your username" value={username} onChange={(e)=>setUsername(e.target.value)} required />
							</div>
							<div>
								<label className="block text-sm font-medium text-neutral-300 mb-2">Password</label>
								<TextInput placeholder="Enter your password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
							</div>
							
							{error && (
								<div className="rounded-xl border border-rose-800/50 bg-rose-950/30 px-4 py-3 text-sm text-rose-300 backdrop-blur-sm">
									{error}
								</div>
							)}
							
							<button 
								type="submit"
								disabled={loading}
								className="w-full rounded-xl bg-gradient-to-r from-rose-600 to-rose-700 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-rose-900/50 transition-all hover:from-rose-700 hover:to-rose-800 hover:shadow-xl hover:shadow-rose-900/60 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
							>
								{loading ? 'Signing in...' : 'Sign in'}
							</button>
							
							<div className="text-center text-sm text-neutral-400">
								Don't have an account?{' '}
								<Link to="/register" className="font-semibold text-rose-400 hover:text-rose-300 transition-colors">
									Sign up
								</Link>
							</div>
						</form>
					</div>
				</div>
			</div>
		</Layout>
	)
}

export function Register() {
	const [username, setUsername] = useState('')
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [error, setError] = useState('')
	const [loading, setLoading] = useState(false)
	const navigate = useNavigate()

	async function submit(e: React.FormEvent) {
		e.preventDefault()
		setError('')
		setLoading(true)
		try {
			await api.post('/auth/register/', { username, email, password })
			navigate('/login')
		} catch (err: any) {
			const data = err?.response?.data
			if (typeof data === 'object' && data) {
				// Collect field errors if provided by DRF
				const msgs: string[] = []
				if (data.detail) msgs.push(String(data.detail))
				;['username','email','password','non_field_errors'].forEach((k)=>{
					const v = (data as any)[k]
					if (Array.isArray(v)) msgs.push(`${k}: ${v.join(' ')}`)
					else if (typeof v === 'string') msgs.push(`${k}: ${v}`)
				})
				setError(msgs.join('\n') || 'Registration failed. Please try again.')
			} else {
				setError('Registration failed. Please try again.')
			}
		} finally {
			setLoading(false)
		}
	}

	return (
		<Layout>
			<div className="mx-auto max-w-md">
				<div className="relative overflow-hidden rounded-3xl border border-neutral-800/50 bg-gradient-to-br from-neutral-900/80 to-neutral-950/80 backdrop-blur-xl p-8 shadow-2xl">
					{/* Decorative gradient */}
					<div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-rose-600/10 blur-3xl" />
					<div className="absolute -left-20 -bottom-20 h-40 w-40 rounded-full bg-rose-400/10 blur-3xl" />
					
					<div className="relative z-10">
						<div className="mb-8 text-center">
							<div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-600 to-rose-800 shadow-lg shadow-rose-900/50 mb-4">
								<svg className="h-7 w-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
								</svg>
							</div>
							<h2 className="text-3xl font-bold text-white mb-2">Create your account</h2>
							<p className="text-neutral-400">Join SkillLink P2P and start trading skills</p>
						</div>
						
						<form onSubmit={submit} className="space-y-5">
							<div>
								<label className="block text-sm font-medium text-neutral-300 mb-2">Username</label>
								<TextInput placeholder="Choose a username" value={username} onChange={(e)=>setUsername(e.target.value)} required />
							</div>
							<div>
								<label className="block text-sm font-medium text-neutral-300 mb-2">Email</label>
								<TextInput type="email" placeholder="your@email.com" value={email} onChange={(e)=>setEmail(e.target.value)} required />
							</div>
							<div>
								<label className="block text-sm font-medium text-neutral-300 mb-2">Password</label>
								<TextInput placeholder="Create a strong password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
							</div>
							
							{error && (
								<div className="rounded-xl border border-rose-800/50 bg-rose-950/30 px-4 py-3 text-sm text-rose-300 backdrop-blur-sm">
									{error}
								</div>
							)}
							
							<button 
								type="submit"
								disabled={loading}
								className="w-full rounded-xl bg-gradient-to-r from-rose-600 to-rose-700 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-rose-900/50 transition-all hover:from-rose-700 hover:to-rose-800 hover:shadow-xl hover:shadow-rose-900/60 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
							>
								{loading ? 'Creating account...' : 'Create account'}
							</button>
							
							<div className="text-center text-sm text-neutral-400">
								Already have an account?{' '}
								<Link to="/login" className="font-semibold text-rose-400 hover:text-rose-300 transition-colors">
									Sign in
								</Link>
							</div>
						</form>
					</div>
				</div>
			</div>
		</Layout>
	)
}
