import { useState, useEffect } from 'react'
import Layout from '../components/Layout'
import { api } from '../lib/api'

interface BankDetails {
	bank_name: string
	account_title: string
	iban: string
	swift_code: string
	branch_code: string
	branch_name: string
}

export default function AdminFinance() {
	const [bankDetails, setBankDetails] = useState<BankDetails>({
		bank_name: '',
		account_title: '',
		iban: '',
		swift_code: '',
		branch_code: '',
		branch_name: ''
	})
	const [isEditing, setIsEditing] = useState(false)
	const [loading, setLoading] = useState(true)
	const [saving, setSaving] = useState(false)
	const [message, setMessage] = useState('')

	useEffect(() => {
		loadBankDetails()
	}, [])

	async function loadBankDetails() {
		try {
			const { data } = await api.get('/admin/finance/bank-details/')
			setBankDetails(data)
		} catch (err) {
			setMessage('Failed to load bank details')
		} finally {
			setLoading(false)
		}
	}

	async function saveBankDetails() {
		setSaving(true)
		try {
			await api.post('/admin/finance/bank-details/', bankDetails)
			setMessage('Bank details saved successfully')
			setIsEditing(false)
			setTimeout(() => setMessage(''), 3000)
		} catch (err: any) {
			setMessage(err?.response?.data?.detail || 'Failed to save bank details')
		} finally {
			setSaving(false)
		}
	}

	if (loading) return <Layout><div className="p-6 text-neutral-300">Loading...</div></Layout>

	return (
		<Layout>
			<div className="max-w-2xl mx-auto">
				<div className="mb-8">
					<h1 className="text-3xl font-bold text-white mb-2">Finance Settings</h1>
					<p className="text-neutral-400">Manage admin payout bank account details</p>
				</div>

				<div className="rounded-lg bg-neutral-900 border border-neutral-800 p-8">
					<div className="mb-6 p-4 rounded-lg bg-rose-900/20 border border-rose-700/30">
						<p className="text-sm text-neutral-300">
							<span className="font-semibold text-rose-300">⚠️ Important:</span> These bank details are used for admin payouts only and are never shown to end-users. Keep this information secure.
						</p>
					</div>

					<div className="space-y-6">
						{/* Bank Name */}
						<div>
							<label className="block text-sm font-medium text-neutral-300 mb-2">Bank Name</label>
							<input
								type="text"
								value={bankDetails.bank_name}
								onChange={(e) => setBankDetails({ ...bankDetails, bank_name: e.target.value })}
								disabled={!isEditing}
								placeholder="e.g., Bank Alfalah"
								className={`w-full rounded border px-4 py-2 text-sm transition-colors ${
									isEditing
										? 'border-neutral-700 bg-neutral-800 text-white focus:outline-none focus:ring-2 focus:ring-rose-500'
										: 'border-neutral-700 bg-neutral-800/50 text-neutral-400'
								}`}
							/>
						</div>

						{/* Account Title */}
						<div>
							<label className="block text-sm font-medium text-neutral-300 mb-2">Account Title</label>
							<input
								type="text"
								value={bankDetails.account_title}
								onChange={(e) => setBankDetails({ ...bankDetails, account_title: e.target.value })}
								disabled={!isEditing}
								placeholder="Account holder name"
								className={`w-full rounded border px-4 py-2 text-sm transition-colors ${
									isEditing
										? 'border-neutral-700 bg-neutral-800 text-white focus:outline-none focus:ring-2 focus:ring-rose-500'
										: 'border-neutral-700 bg-neutral-800/50 text-neutral-400'
								}`}
							/>
						</div>

						{/* IBAN */}
						<div>
							<label className="block text-sm font-medium text-neutral-300 mb-2">IBAN</label>
							<input
								type="text"
								value={bankDetails.iban}
								onChange={(e) => setBankDetails({ ...bankDetails, iban: e.target.value })}
								disabled={!isEditing}
								placeholder="International Bank Account Number"
								className={`w-full rounded border px-4 py-2 text-sm transition-colors ${
									isEditing
										? 'border-neutral-700 bg-neutral-800 text-white focus:outline-none focus:ring-2 focus:ring-rose-500'
										: 'border-neutral-700 bg-neutral-800/50 text-neutral-400'
								}`}
							/>
						</div>

						{/* SWIFT Code */}
						<div>
							<label className="block text-sm font-medium text-neutral-300 mb-2">SWIFT Code</label>
							<input
								type="text"
								value={bankDetails.swift_code}
								onChange={(e) => setBankDetails({ ...bankDetails, swift_code: e.target.value })}
								disabled={!isEditing}
								placeholder="SWIFT/BIC code"
								className={`w-full rounded border px-4 py-2 text-sm transition-colors ${
									isEditing
										? 'border-neutral-700 bg-neutral-800 text-white focus:outline-none focus:ring-2 focus:ring-rose-500'
										: 'border-neutral-700 bg-neutral-800/50 text-neutral-400'
								}`}
							/>
						</div>

						{/* Branch Code */}
						<div>
							<label className="block text-sm font-medium text-neutral-300 mb-2">Branch Code</label>
							<input
								type="text"
								value={bankDetails.branch_code}
								onChange={(e) => setBankDetails({ ...bankDetails, branch_code: e.target.value })}
								disabled={!isEditing}
								placeholder="Branch code"
								className={`w-full rounded border px-4 py-2 text-sm transition-colors ${
									isEditing
										? 'border-neutral-700 bg-neutral-800 text-white focus:outline-none focus:ring-2 focus:ring-rose-500'
										: 'border-neutral-700 bg-neutral-800/50 text-neutral-400'
								}`}
							/>
						</div>

						{/* Branch Name */}
						<div>
							<label className="block text-sm font-medium text-neutral-300 mb-2">Branch Name</label>
							<input
								type="text"
								value={bankDetails.branch_name}
								onChange={(e) => setBankDetails({ ...bankDetails, branch_name: e.target.value })}
								disabled={!isEditing}
								placeholder="Branch name"
								className={`w-full rounded border px-4 py-2 text-sm transition-colors ${
									isEditing
										? 'border-neutral-700 bg-neutral-800 text-white focus:outline-none focus:ring-2 focus:ring-rose-500'
										: 'border-neutral-700 bg-neutral-800/50 text-neutral-400'
								}`}
							/>
						</div>
					</div>

					{message && (
						<div className={`mt-6 p-4 rounded-lg border ${
							message.includes('success')
								? 'bg-emerald-900/20 border-emerald-700/30 text-emerald-300'
								: 'bg-rose-900/20 border-rose-700/30 text-rose-300'
						}`}>
							{message}
						</div>
					)}

					<div className="flex gap-3 mt-8">
						{!isEditing ? (
							<button
								onClick={() => setIsEditing(true)}
								className="px-6 py-2 rounded bg-red-900 text-white font-medium hover:bg-red-800 transition-colors"
							>
								Edit Details
							</button>
						) : (
							<>
								<button
									onClick={saveBankDetails}
									disabled={saving}
									className="px-6 py-2 rounded bg-red-900 text-white font-medium hover:bg-red-800 disabled:opacity-50 transition-colors"
								>
									{saving ? 'Saving...' : 'Save Changes'}
								</button>
								<button
									onClick={() => setIsEditing(false)}
									className="px-6 py-2 rounded border border-neutral-700 text-neutral-300 font-medium hover:bg-neutral-800 transition-colors"
								>
									Cancel
								</button>
							</>
						)}
					</div>
				</div>
			</div>
		</Layout>
	)
}
