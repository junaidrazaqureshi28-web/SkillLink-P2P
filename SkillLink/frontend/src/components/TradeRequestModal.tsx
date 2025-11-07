import { useState } from 'react'

interface TradeRequestModalProps {
	isOpen: boolean
	onClose: () => void
	targetUser: { username: string; id: number } | null
	onSubmit: (data: TradeRequestData) => Promise<void>
}

export interface TradeRequestData {
	offered_skill: string
	requested_skill: string
	description: string
	target_user_id: number
}

export default function TradeRequestModal({ isOpen, onClose, targetUser, onSubmit }: TradeRequestModalProps) {
	const [formData, setFormData] = useState({
		offered_skill: '',
		requested_skill: '',
		description: ''
	})
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState('')

	if (!isOpen || !targetUser) return null

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault()
		if (!formData.offered_skill || !formData.requested_skill) {
			setError('Please fill in all fields')
			return
		}

		setLoading(true)
		try {
			await onSubmit({
				...formData,
				target_user_id: targetUser.id
			})
			setFormData({ offered_skill: '', requested_skill: '', description: '' })
			setError('')
			onClose()
		} catch (err: any) {
			setError(err.message || 'Failed to send trade request')
		} finally {
			setLoading(false)
		}
	}

	return (
		<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
			<div className="bg-neutral-900 border border-neutral-800 rounded-lg p-8 max-w-md w-full mx-4">
				<div className="flex items-center justify-between mb-6">
					<h2 className="text-2xl font-bold text-white">Send Trade Request</h2>
					<button
						onClick={onClose}
						className="text-neutral-400 hover:text-white transition-colors"
					>
						<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
						</svg>
					</button>
				</div>

				<p className="text-neutral-400 text-sm mb-6">
					Send a skill trade request to <span className="text-white font-semibold">@{targetUser.username}</span>
				</p>

				<form onSubmit={handleSubmit} className="space-y-4">
					<div>
						<label className="block text-sm font-medium text-neutral-300 mb-2">
							Skill You're Offering
						</label>
						<input
							type="text"
							placeholder="e.g., Web Development, Graphic Design"
							value={formData.offered_skill}
							onChange={(e) => setFormData({ ...formData, offered_skill: e.target.value })}
							className="w-full rounded border border-neutral-700 bg-neutral-800 text-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
						/>
					</div>

					<div>
						<label className="block text-sm font-medium text-neutral-300 mb-2">
							Skill You're Requesting
						</label>
						<input
							type="text"
							placeholder="e.g., Video Editing, SEO"
							value={formData.requested_skill}
							onChange={(e) => setFormData({ ...formData, requested_skill: e.target.value })}
							className="w-full rounded border border-neutral-700 bg-neutral-800 text-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
						/>
					</div>

					<div>
						<label className="block text-sm font-medium text-neutral-300 mb-2">
							Message (Optional)
						</label>
						<textarea
							placeholder="Tell them more about what you're looking for..."
							value={formData.description}
							onChange={(e) => setFormData({ ...formData, description: e.target.value })}
							rows={3}
							className="w-full rounded border border-neutral-700 bg-neutral-800 text-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500 resize-none"
						/>
					</div>

					{error && (
						<div className="p-3 rounded-lg bg-rose-900/20 border border-rose-700/30 text-rose-300 text-sm">
							{error}
						</div>
					)}

					<div className="flex gap-3 pt-4">
						<button
							type="button"
							onClick={onClose}
							className="flex-1 px-4 py-2 rounded border border-neutral-700 text-neutral-300 font-medium hover:bg-neutral-800 transition-colors"
						>
							Cancel
						</button>
						<button
							type="submit"
							disabled={loading}
							className="flex-1 px-4 py-2 rounded bg-red-900 text-white font-medium hover:bg-red-800 disabled:opacity-50 transition-colors"
						>
							{loading ? 'Sending...' : 'Send Request'}
						</button>
					</div>
				</form>
			</div>
		</div>
	)
}
