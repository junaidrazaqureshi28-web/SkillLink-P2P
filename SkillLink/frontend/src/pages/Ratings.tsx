import { useEffect, useState } from 'react'
import Layout from '../components/Layout'
import { api } from '../lib/api'

type Rating = { id:number; score:number; comment:string; rater_username:string; ratee_username:string; created_at?:string }

export default function Ratings() {
	const [ratings, setRatings] = useState<Rating[]>([])
	const [tradeId, setTradeId] = useState('')
	const [rateeId, setRateeId] = useState('')
	const [score, setScore] = useState(5)
	const [comment, setComment] = useState('')
	const [error, setError] = useState('')
	const [notice, setNotice] = useState('')

	async function load() {
		try {
			const { data } = await api.get('/ratings/')
			setRatings(data.results || data)
		} catch {
			setError('Failed to load ratings. Please login.')
		}
	}
	useEffect(() => { load() }, [])

	async function submit(e: React.FormEvent) {
		e.preventDefault()
		setError(''); setNotice('')
		if (!tradeId || !rateeId) {
			setError('Please fill all fields')
			return
		}
		try {
			await api.post('/ratings/', { trade: Number(tradeId), ratee: Number(rateeId), score, comment })
			setTradeId(''); setRateeId(''); setScore(5); setComment('')
			setNotice('Rating submitted successfully')
			setTimeout(() => setNotice(''), 2000)
			load()
		} catch (e: any) {
			setError(e?.response?.data?.detail || 'Failed to submit rating')
		}
	}

	return (
		<Layout>
			<div className="space-y-6">
				<h2 className="text-2xl font-semibold text-white">Ratings & Reviews</h2>
				{notice && <div className="rounded-md border border-emerald-700/30 bg-emerald-900/40 px-3 py-2 text-sm text-emerald-200">{notice}</div>}
				{error && <div className="rounded-md border border-rose-700/30 bg-rose-900/40 px-3 py-2 text-sm text-rose-200">{error}</div>}
				<form onSubmit={submit} className="grid gap-3 md:grid-cols-2 lg:grid-cols-4 items-end rounded-xl border border-neutral-800 bg-neutral-900 p-5 shadow-sm">
					<input className="rounded-md border border-neutral-700 bg-neutral-950 text-neutral-100 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-rose-700/40" placeholder="Trade ID" type="number" value={tradeId} onChange={(e)=>setTradeId(e.target.value)} />
					<input className="rounded-md border border-neutral-700 bg-neutral-950 text-neutral-100 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-rose-700/40" placeholder="Ratee User ID" type="number" value={rateeId} onChange={(e)=>setRateeId(e.target.value)} />
					<div>
						<label className="block text-xs text-neutral-400 mb-1">Score (1-5)</label>
						<input className="w-full rounded-md border border-neutral-700 bg-neutral-950 text-neutral-100 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-rose-700/40" type="number" min={1} max={5} value={score} onChange={(e)=>setScore(Number(e.target.value))} />
					</div>
					<button className="rounded-md bg-rose-700 px-4 py-2 text-sm font-medium text-white shadow hover:bg-rose-800">Submit Rating</button>
				</form>
				<div className="mt-4">
					<textarea className="w-full rounded-md border border-neutral-700 bg-neutral-950 text-neutral-100 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-rose-700/40" rows={3} placeholder="Comment (optional)" value={comment} onChange={(e)=>setComment(e.target.value)} />
				</div>

				{ratings.length === 0 ? (
					<div className="rounded-xl border border-neutral-800 bg-neutral-900 p-8 text-center text-neutral-400">
						No ratings yet. Complete a trade to leave a rating!
					</div>
				) : (
					<ul className="space-y-4">
						{ratings.map(r => (
							<li key={r.id} className="rounded-xl border border-neutral-800 bg-neutral-900 p-5 shadow-sm">
								<div className="flex items-start justify-between gap-4">
									<div className="flex-1">
										<div className="flex items-center gap-3 mb-2">
											<div className="text-2xl font-bold text-white">{r.score}</div>
											<div className="text-neutral-400">/ 5</div>
											<div className="flex gap-1">
												{Array.from({length: 5}).map((_, i) => (
													<span key={i} className={`text-lg ${i < r.score ? 'text-yellow-400' : 'text-neutral-600'}`}>★</span>
												))}
											</div>
										</div>
										<div className="text-sm text-neutral-300 mb-1">
											<span className="font-medium">{r.rater_username}</span> rated <span className="font-medium">{r.ratee_username}</span>
										</div>
										{r.comment && <div className="text-sm text-neutral-400 mt-2 italic">"{r.comment}"</div>}
										{r.created_at && <div className="text-xs text-neutral-500 mt-2">{new Date(r.created_at).toLocaleDateString()}</div>}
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
