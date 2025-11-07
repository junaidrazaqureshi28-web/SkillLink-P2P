import { useState } from 'react'

interface PaymentModalProps {
	isOpen: boolean
	onClose: () => void
	onPaymentSuccess: () => void
}

export default function PaymentModal({ isOpen, onClose, onPaymentSuccess }: PaymentModalProps) {
	const [selectedMethod, setSelectedMethod] = useState<string | null>(null)
	const [loading, setLoading] = useState(false)

	if (!isOpen) return null

	const handlePayment = async () => {
		if (!selectedMethod) return
		
		setLoading(true)
		try {
			// Simulate payment processing
			await new Promise(resolve => setTimeout(resolve, 2000))
			onPaymentSuccess()
			onClose()
		} finally {
			setLoading(false)
		}
	}

	return (
		<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
			<div className="bg-neutral-900 border border-neutral-800 rounded-lg p-8 max-w-md w-full mx-4">
				<div className="flex items-center justify-between mb-6">
					<h2 className="text-2xl font-bold text-white">Upgrade to Premium</h2>
					<button
						onClick={onClose}
						className="text-neutral-400 hover:text-white transition-colors"
					>
						<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
						</svg>
					</button>
				</div>

				<div className="mb-6 p-4 rounded-lg bg-rose-900/20 border border-rose-700/30">
					<p className="text-neutral-300 text-sm mb-2">Monthly Subscription</p>
					<p className="text-3xl font-bold text-white">$5<span className="text-lg text-neutral-400">/month</span></p>
					<p className="text-xs text-neutral-400 mt-2">Unlimited skill trades + premium features</p>
				</div>

				<div className="space-y-3 mb-6">
					<label className="flex items-center p-3 border border-neutral-700 rounded-lg cursor-pointer hover:bg-neutral-800/50 transition-colors">
						<input
							type="radio"
							name="payment"
							value="stripe"
							checked={selectedMethod === 'stripe'}
							onChange={(e) => setSelectedMethod(e.target.value)}
							className="w-4 h-4"
						/>
						<span className="ml-3 text-neutral-300">Stripe (Credit/Debit Card)</span>
					</label>

					<label className="flex items-center p-3 border border-neutral-700 rounded-lg cursor-pointer hover:bg-neutral-800/50 transition-colors">
						<input
							type="radio"
							name="payment"
							value="paypal"
							checked={selectedMethod === 'paypal'}
							onChange={(e) => setSelectedMethod(e.target.value)}
							className="w-4 h-4"
						/>
						<span className="ml-3 text-neutral-300">PayPal</span>
					</label>

					<label className="flex items-center p-3 border border-neutral-700 rounded-lg cursor-pointer hover:bg-neutral-800/50 transition-colors">
						<input
							type="radio"
							name="payment"
							value="easypaisa"
							checked={selectedMethod === 'easypaisa'}
							onChange={(e) => setSelectedMethod(e.target.value)}
							className="w-4 h-4"
						/>
						<span className="ml-3 text-neutral-300">Easypaisa</span>
					</label>

					<label className="flex items-center p-3 border border-neutral-700 rounded-lg cursor-pointer hover:bg-neutral-800/50 transition-colors">
						<input
							type="radio"
							name="payment"
							value="jazzcash"
							checked={selectedMethod === 'jazzcash'}
							onChange={(e) => setSelectedMethod(e.target.value)}
							className="w-4 h-4"
						/>
						<span className="ml-3 text-neutral-300">JazzCash</span>
					</label>

					<label className="flex items-center p-3 border border-neutral-700 rounded-lg cursor-pointer hover:bg-neutral-800/50 transition-colors">
						<input
							type="radio"
							name="payment"
							value="bank"
							checked={selectedMethod === 'bank'}
							onChange={(e) => setSelectedMethod(e.target.value)}
							className="w-4 h-4"
						/>
						<span className="ml-3 text-neutral-300">Bank Transfer</span>
					</label>
				</div>

				<div className="flex gap-3">
					<button
						onClick={onClose}
						className="flex-1 px-4 py-2 rounded border border-neutral-700 text-neutral-300 font-medium hover:bg-neutral-800 transition-colors"
					>
						Cancel
					</button>
					<button
						onClick={handlePayment}
						disabled={!selectedMethod || loading}
						className="flex-1 px-4 py-2 rounded bg-red-900 text-white font-medium hover:bg-red-800 disabled:opacity-50 transition-colors"
					>
						{loading ? 'Processing...' : 'Continue'}
					</button>
				</div>
			</div>
		</div>
	)
}
