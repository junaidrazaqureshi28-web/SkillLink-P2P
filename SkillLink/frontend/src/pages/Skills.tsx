import { useEffect, useState } from 'react'
import Layout from '../components/Layout'
import TradeRequestModal from '../components/TradeRequestModal'
import { api } from '../lib/api'

interface Skill { id:number; title:string; description:string; owner_username:string; owner_id?: number }

export default function Skills() {
	const [skills, setSkills] = useState<Skill[]>([])
	const [q, setQ] = useState('')
	const [title, setTitle] = useState('')
	const [description, setDescription] = useState('')
	const [notice, setNotice] = useState('')
	const [error, setError] = useState('')
	const [tradeModalOpen, setTradeModalOpen] = useState(false)
	const [selectedUser, setSelectedUser] = useState<{ username: string; id: number } | null>(null)

	async function load() {
		const { data } = await api.get('/skills/', { params: q ? { q } : {} })
		setSkills(data.results || data)
	}

	useEffect(() => { load() }, [])

	async function createSkill(e: React.FormEvent) {
		e.preventDefault()
		setNotice(''); setError('')
		try {
			await api.post('/skills/', { title, description })
			setTitle(''); setDescription('');
			setNotice('Skill added successfully')
			load()
		} catch {
			setError('Failed to add skill. Please login and try again.')
		}
	}

	async function handleTradeRequest(data: any) {
		try {
			await api.post('/trades/', data)
			setNotice('Trade request sent successfully!')
			setTimeout(() => setNotice(''), 3000)
		} catch (err: any) {
			setError(err?.response?.data?.detail || 'Failed to send trade request')
			setTimeout(() => setError(''), 3000)
		}
	}

	const openTradeModal = (username: string, userId: number) => {
		setSelectedUser({ username, id: userId })
		setTradeModalOpen(true)
	}

	return (
		<Layout>
			<div className="space-y-8">
				{/* Header */}
				<div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
					<div>
						<h1 className="text-4xl font-bold text-white mb-2">Skills Marketplace</h1>
						<p className="text-neutral-400">Discover and share professional skills</p>
					</div>
					<div className="px-4 py-2 rounded-xl bg-rose-950/30 border border-rose-800/50 backdrop-blur-sm">
						<div className="text-2xl font-bold text-rose-400">{skills.length}</div>
						<div className="text-xs text-neutral-400">skill{skills.length !== 1 ? 's' : ''} available</div>
					</div>
				</div>

				{/* Search Bar */}
				<div className="relative">
					<div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-rose-950/20 to-rose-900/10 blur-xl" />
					<div className="relative flex flex-col gap-4 md:flex-row md:items-center rounded-2xl border border-neutral-800/50 bg-gradient-to-br from-neutral-900/50 to-neutral-950/50 backdrop-blur-xl p-6 shadow-xl">
						<div className="md:flex-1 relative">
							<svg className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
							</svg>
							<input 
								className="w-full rounded-xl border border-neutral-700/50 bg-neutral-950/50 backdrop-blur-sm text-neutral-100 px-4 py-3 pl-12 text-sm shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-rose-600/50 focus:border-rose-600/50 hover:border-neutral-600" 
								placeholder="Search skills by title or description..." 
								value={q} 
								onChange={(e)=>setQ(e.target.value)}
								onKeyDown={(e) => e.key === 'Enter' && load()}
							/>
						</div>
						<button 
							className="rounded-xl border border-rose-700/50 bg-gradient-to-r from-rose-600 to-rose-700 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-900/50 transition-all hover:from-rose-700 hover:to-rose-800 hover:shadow-xl hover:scale-105" 
							onClick={load}
						>
							Search
						</button>
					</div>
				</div>

				{/* Add Skill Form */}
				<div className="relative overflow-hidden rounded-2xl border border-neutral-800/50 bg-gradient-to-br from-neutral-900/50 to-neutral-950/50 backdrop-blur-xl p-6 shadow-xl">
					<div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-rose-600/5 blur-3xl" />
					<div className="relative z-10">
						<h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
							<svg className="h-5 w-5 text-rose-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
							</svg>
							Add Your Skill
						</h3>
						<form onSubmit={createSkill} className="grid gap-4 md:grid-cols-3 items-end">
							<div>
								<label className="block text-sm font-medium text-neutral-300 mb-2">Skill Title</label>
								<input 
									className="w-full rounded-xl border border-neutral-700/50 bg-neutral-950/50 backdrop-blur-sm text-neutral-100 px-4 py-3 text-sm shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-rose-600/50 focus:border-rose-600/50" 
									placeholder="e.g., Web Development" 
									value={title} 
									onChange={(e)=>setTitle(e.target.value)} 
								/>
							</div>
							<div>
								<label className="block text-sm font-medium text-neutral-300 mb-2">Description</label>
								<input 
									className="w-full rounded-xl border border-neutral-700/50 bg-neutral-950/50 backdrop-blur-sm text-neutral-100 px-4 py-3 text-sm shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-rose-600/50 focus:border-rose-600/50" 
									placeholder="Brief description..." 
									value={description} 
									onChange={(e)=>setDescription(e.target.value)} 
								/>
							</div>
							<button className="rounded-xl bg-gradient-to-r from-rose-600 to-rose-700 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-900/50 transition-all hover:from-rose-700 hover:to-rose-800 hover:shadow-xl hover:scale-105">
								Add Skill
							</button>
						</form>
					</div>
				</div>

				{notice && (
					<div className="rounded-xl border border-emerald-700/30 bg-emerald-950/30 backdrop-blur-sm px-5 py-4 text-sm text-emerald-200 shadow-lg">
						<div className="flex items-center gap-2">
							<svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
							</svg>
							{notice}
						</div>
					</div>
				)}
				{error && (
					<div className="rounded-xl border border-rose-700/30 bg-rose-950/30 backdrop-blur-sm px-5 py-4 text-sm text-rose-200 shadow-lg">
						<div className="flex items-center gap-2">
							<svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
							</svg>
							{error}
						</div>
					</div>
				)}

				{/* Skills Grid */}
				{skills.length === 0 ? (
					<div className="relative overflow-hidden rounded-2xl border border-neutral-800/50 bg-gradient-to-br from-neutral-900/50 to-neutral-950/50 backdrop-blur-xl p-16 text-center shadow-xl">
						<div className="absolute inset-0 bg-gradient-to-br from-rose-950/0 to-rose-950/0" />
						<div className="relative z-10">
							<svg className="mx-auto h-16 w-16 text-neutral-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
							</svg>
							<div className="text-xl font-semibold text-neutral-300 mb-2">No skills found</div>
							<div className="text-sm text-neutral-500">Try a different search or add your first skill!</div>
						</div>
					</div>
				) : (
					<ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
						{skills.map(s => (
							<li key={s.id} className="group relative overflow-hidden rounded-2xl border border-neutral-800/50 bg-gradient-to-br from-neutral-900/50 to-neutral-950/50 backdrop-blur-sm p-6 shadow-lg transition-all hover:border-rose-700/50 hover:shadow-xl hover:shadow-rose-900/20 hover:-translate-y-1">
								<div className="absolute inset-0 bg-gradient-to-br from-rose-950/0 to-rose-950/0 group-hover:from-rose-950/20 group-hover:to-transparent transition-all" />
								<div className="relative z-10 flex flex-col gap-4">
									<div>
										<h3 className="text-xl font-bold text-white mb-2 group-hover:text-rose-100 transition-colors">{s.title}</h3>
										<p className="text-sm text-neutral-300 leading-relaxed line-clamp-3">{s.description || 'No description provided'}</p>
									</div>
									<div className="flex items-center justify-between pt-4 border-t border-neutral-800/50">
										<div className="text-xs text-neutral-400">
											by <span className="text-rose-400 font-semibold">{s.owner_username}</span>
										</div>
										<button 
											onClick={() => openTradeModal(s.owner_username, s.owner_id || 0)}
											className="text-xs font-medium text-rose-400 hover:text-rose-300 transition-colors flex items-center gap-1"
										>
											Send Trade
											<svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
												<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
											</svg>
										</button>
									</div>
								</div>
							</li>
						))}
					</ul>
				)}

				<TradeRequestModal
					isOpen={tradeModalOpen}
					onClose={() => setTradeModalOpen(false)}
					targetUser={selectedUser}
					onSubmit={handleTradeRequest}
				/>
			</div>
		</Layout>
	)
}
