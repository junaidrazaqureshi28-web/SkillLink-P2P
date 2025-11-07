import { Link } from 'react-router-dom'
import Layout from './components/Layout'

function App() {
	return (
		<Layout>
			{/* Hero Section */}
			<section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-rose-950/50 via-rose-900/30 to-black/50 border border-rose-900/30 p-8 md:p-16 text-white shadow-2xl backdrop-blur-sm">
				{/* Animated background elements */}
				<div className="absolute inset-0 overflow-hidden rounded-3xl">
					<div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-rose-600/20 blur-3xl animate-pulse" />
					<div className="absolute -left-24 -bottom-24 h-80 w-80 rounded-full bg-rose-400/10 blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
					<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-64 rounded-full bg-rose-500/5 blur-3xl animate-pulse" style={{ animationDelay: '0.5s' }} />
				</div>
				
				{/* Content */}
				<div className="relative z-10 max-w-3xl">
					<div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-950/50 border border-rose-800/50 text-xs font-medium text-rose-300 mb-6 backdrop-blur-sm">
						<span className="relative flex h-2 w-2">
							<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
							<span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
						</span>
						Live Platform
					</div>
					
					<h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
						<span className="bg-gradient-to-r from-white via-rose-100 to-rose-200 bg-clip-text text-transparent">
							Trade skills,
						</span>
						<br />
						<span className="bg-gradient-to-r from-rose-300 via-rose-400 to-rose-500 bg-clip-text text-transparent">
							not money
						</span>
					</h1>
					
					<p className="text-xl md:text-2xl text-rose-100/80 mb-8 leading-relaxed max-w-2xl">
						Discover talented individuals, propose skill exchanges, collaborate seamlessly, and build meaningful professional connections.
					</p>
					
					<div className="flex flex-wrap gap-4">
						<Link 
							to="/register" 
							className="group inline-flex h-12 items-center gap-2 rounded-xl bg-gradient-to-r from-white to-neutral-100 px-6 text-base font-semibold text-black shadow-xl shadow-white/20 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-white/30"
						>
							Get started free
							<svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
							</svg>
						</Link>
						<Link 
							to="/skills" 
							className="inline-flex h-12 items-center rounded-xl border-2 border-rose-700/50 bg-rose-950/30 backdrop-blur-sm px-6 text-base font-semibold text-white transition-all hover:bg-rose-900/50 hover:border-rose-600 hover:scale-105"
						>
							Explore skills
						</Link>
					</div>
				</div>
			</section>

			{/* Subscription Card */}
			<section className="mt-16 mb-16">
				<div className="relative overflow-hidden rounded-2xl border-2 border-rose-600/50 bg-gradient-to-br from-rose-950/30 to-rose-900/20 backdrop-blur-xl p-8 md:p-12 shadow-2xl">
					<div className="absolute inset-0 bg-gradient-to-br from-rose-950/20 to-transparent" />
					<div className="relative z-10 max-w-2xl">
						<div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-900/50 border border-rose-700/50 text-xs font-medium text-rose-300 mb-4">
							<svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
								<path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
							</svg>
							Premium Subscription
						</div>
						<h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Unlock Unlimited Skill Trading</h2>
						<p className="text-lg text-rose-100/80 mb-8">Get unlimited skill trades, priority support, and exclusive features for just $5/month.</p>
						
						<div className="grid md:grid-cols-2 gap-6 mb-8">
							<div className="flex items-start gap-3">
								<svg className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
								</svg>
								<div>
									<h3 className="font-semibold text-white">Unlimited Trades</h3>
									<p className="text-sm text-neutral-300">Trade skills without monthly limits</p>
								</div>
							</div>
							<div className="flex items-start gap-3">
								<svg className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
								</svg>
								<div>
									<h3 className="font-semibold text-white">Priority Support</h3>
									<p className="text-sm text-neutral-300">Get help when you need it</p>
								</div>
							</div>
							<div className="flex items-start gap-3">
								<svg className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
								</svg>
								<div>
									<h3 className="font-semibold text-white">Featured Profile</h3>
									<p className="text-sm text-neutral-300">Stand out in the marketplace</p>
								</div>
							</div>
							<div className="flex items-start gap-3">
								<svg className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
								</svg>
								<div>
									<h3 className="font-semibold text-white">Advanced Analytics</h3>
									<p className="text-sm text-neutral-300">Track your trading performance</p>
								</div>
							</div>
						</div>

						<div className="flex flex-wrap gap-4">
							<div className="text-4xl font-bold text-white">$5<span className="text-lg text-neutral-400">/month</span></div>
							<button className="inline-flex h-12 items-center rounded-xl bg-gradient-to-r from-rose-600 to-rose-700 px-8 text-base font-semibold text-white shadow-lg shadow-rose-900/50 transition-all hover:from-rose-700 hover:to-rose-800 hover:shadow-xl hover:scale-105">
								Upgrade Now
							</button>
						</div>
					</div>
				</div>
			</section>

			{/* Features Grid */}
			<section className="mt-16 grid gap-6 md:grid-cols-3">
				<div className="group relative overflow-hidden rounded-2xl border border-neutral-800/50 bg-gradient-to-br from-neutral-900/50 to-neutral-950/50 p-8 backdrop-blur-sm transition-all hover:border-rose-800/50 hover:shadow-xl hover:shadow-rose-900/20 hover:-translate-y-1">
					<div className="absolute inset-0 bg-gradient-to-br from-rose-950/0 to-rose-950/0 group-hover:from-rose-950/20 group-hover:to-transparent transition-all" />
					<div className="relative z-10">
						<div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-rose-600 to-rose-800 shadow-lg shadow-rose-900/50">
							<svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
							</svg>
						</div>
						<h3 className="text-xl font-bold text-white mb-3">Showcase Your Skills</h3>
						<p className="text-neutral-400 leading-relaxed">Create a professional profile, highlight your expertise, and let others discover what you bring to the table.</p>
					</div>
				</div>
				
				<div className="group relative overflow-hidden rounded-2xl border border-neutral-800/50 bg-gradient-to-br from-neutral-900/50 to-neutral-950/50 p-8 backdrop-blur-sm transition-all hover:border-rose-800/50 hover:shadow-xl hover:shadow-rose-900/20 hover:-translate-y-1">
					<div className="absolute inset-0 bg-gradient-to-br from-rose-950/0 to-rose-950/0 group-hover:from-rose-950/20 group-hover:to-transparent transition-all" />
					<div className="relative z-10">
						<div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-rose-600 to-rose-800 shadow-lg shadow-rose-900/50">
							<svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
							</svg>
						</div>
						<h3 className="text-xl font-bold text-white mb-3">Propose Fair Trades</h3>
						<p className="text-neutral-400 leading-relaxed">Exchange services directly with skilled professionals. No money involved—just pure skill collaboration.</p>
					</div>
				</div>
				
				<div className="group relative overflow-hidden rounded-2xl border border-neutral-800/50 bg-gradient-to-br from-neutral-900/50 to-neutral-950/50 p-8 backdrop-blur-sm transition-all hover:border-rose-800/50 hover:shadow-xl hover:shadow-rose-900/20 hover:-translate-y-1">
					<div className="absolute inset-0 bg-gradient-to-br from-rose-950/0 to-rose-950/0 group-hover:from-rose-950/20 group-hover:to-transparent transition-all" />
					<div className="relative z-10">
						<div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-rose-600 to-rose-800 shadow-lg shadow-rose-900/50">
							<svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
							</svg>
						</div>
						<h3 className="text-xl font-bold text-white mb-3">Build Reputation</h3>
						<p className="text-neutral-400 leading-relaxed">Complete successful trades, earn ratings, and establish credibility in the skill trading community.</p>
					</div>
				</div>
			</section>
		</Layout>
	)
}

export default App
