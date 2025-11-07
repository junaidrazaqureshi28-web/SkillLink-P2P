import { useEffect, useState } from 'react'
import Layout from '../components/Layout'
import { api } from '../lib/api'

type Trade = {
	id: number
	requester_username: string
	responder_username: string
	status: string
	requested_skill: number
	offered_skill: number | null
	offered_skill_name?: string
	requested_skill_name?: string
	description?: string
}

export default function Trades() {
	const [trades, setTrades] = useState<Trade[]>([])
	const [activeTab, setActiveTab] = useState<'received' | 'sent'>('received')
	const [error, setError] = useState('')
	const [notice, setNotice] = useState('')

	async function load() {
		setError('')
		try {
			const { data } = await api.get('/trades/')
			setTrades(data.results || data)
		} catch (e: any) {
			setError('Failed to load trades. Please login.')
		}
	}

	useEffect(() => { load() }, [])

	async function act(id: number, action: 'accept'|'reject'|'complete') {
		try {
			await api.post(`/trades/${id}/${action}/`, {})
			setNotice(`Trade ${action}ed successfully`)
			setTimeout(() => setNotice(''), 2000)
			load()
		} catch (e: any) {
			setError(e?.response?.data?.detail || `Failed to ${action} trade`)
		}
	}

	const statusColors: Record<string, string> = {
		pending: 'bg-yellow-900/40 text-yellow-300 border-yellow-700/30',
		accepted: 'bg-emerald-900/40 text-emerald-300 border-emerald-700/30',
		rejected: 'bg-rose-900/40 text-rose-300 border-rose-700/30',
		completed: 'bg-blue-900/40 text-blue-300 border-blue-700/30',
	}

	const receivedTrades = trades.filter(t => t.responder_username === 'me' || t.status === 'pending')
	const sentTrades = trades.filter(t => t.requester_username === 'me')
	const displayTrades = activeTab === 'received' ? receivedTrades : sentTrades

	return (
		<Layout>
			<div className="space-y-6">
				<h2 className="text-2xl font-semibold text-white">My Trades</h2>
				
				{/* Tabs */}
				<div className="flex gap-4 border-b border-neutral-800">
					<button
						onClick={() => setActiveTab('received')}
						className={`px-4 py-3 font-medium transition-colors ${
							activeTab === 'received'
								? 'text-rose-400 border-b-2 border-rose-400'
								: 'text-neutral-400 hover:text-neutral-300'
						}`}
					>
						Received ({receivedTrades.length})
					</button>
					<button
						onClick={() => setActiveTab('sent')}
						className={`px-4 py-3 font-medium transition-colors ${
							activeTab === 'sent'
								? 'text-rose-400 border-b-2 border-rose-400'
								: 'text-neutral-400 hover:text-neutral-300'
						}`}
					>
						Sent ({sentTrades.length})
					</button>
				</div>

				{notice && <div className="rounded-md border border-emerald-700/30 bg-emerald-900/40 px-3 py-2 text-sm text-emerald-200">{notice}</div>}
				{error && <div className="rounded-md border border-rose-700/30 bg-rose-900/40 px-3 py-2 text-sm text-rose-200">{error}</div>}
				{displayTrades.length === 0 ? (
					<div className="rounded-xl border border-neutral-800 bg-neutral-900 p-8 text-center text-neutral-400">
						{activeTab === 'received' ? 'No received trades yet.' : 'No sent trades yet. Start by exploring skills and sending trade requests!'}
					</div>
				) : (
					<ul className="space-y-4">
						{displayTrades.map(t => (
							<li key={t.id} className="rounded-xl border border-neutral-800 bg-neutral-900 p-5 shadow-sm hover:bg-neutral-800/50 transition-colors">
								<div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
									<div className="flex-1">
										<div className="flex items-center gap-3 mb-2">
											<span className={`uppercase tracking-wide text-xs px-2.5 py-1 rounded border ${statusColors[t.status] || 'bg-neutral-800 text-neutral-300'}`}>
												{t.status}
											</span>
											<span className="text-sm text-neutral-400">Trade #{t.id}</span>
										</div>
										<div className="text-base font-medium text-white mb-2">{t.requester_username} ↔ {t.responder_username}</div>
										<div className="space-y-1 text-sm text-neutral-400">
											<p>📤 Offering: <span className="text-neutral-300">{t.offered_skill_name || `Skill #${t.offered_skill}`}</span></p>
											<p>📥 Requesting: <span className="text-neutral-300">{t.requested_skill_name || `Skill #${t.requested_skill}`}</span></p>
											{t.description && <p className="text-neutral-300 mt-2">{t.description}</p>}
										</div>
									</div>
									<div className="flex gap-2">
										{t.status === 'pending' && activeTab === 'received' && (
											<>
												<button onClick={()=>act(t.id,'accept')} className="rounded-md bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800">Accept</button>
												<button onClick={()=>act(t.id,'reject')} className="rounded-md bg-rose-700 px-4 py-2 text-sm font-medium text-white hover:bg-rose-800">Reject</button>
											</>
										)}
										{t.status === 'accepted' && (
											<button onClick={()=>act(t.id,'complete')} className="rounded-md bg-red-900 px-4 py-2 text-sm font-medium text-white hover:bg-red-800">Complete</button>
										)}
									</div>
								</div>
							</li>
						))}
					</ul>
				)}
			</div>
		</Layout>
	)
}
