import { useEffect, useState, useRef } from 'react'
import Layout from '../components/Layout'
import PaymentModal from '../components/PaymentModal'
import { api } from '../lib/api'
import { skillSuggestions } from '../data/skillSuggestions'

const API_BASE = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api'

type Experience = { id?: number; title: string; company: string; description: string; start_date: string; end_date: string; is_current: boolean }
type Education = { id?: number; degree: string; institution: string; field_of_study: string; description: string; start_date: string; end_date: string }
type Certificate = { id?: number; name: string; issuing_organization: string; issue_date: string; expiry_date: string; credential_id: string; credential_url: string }

export default function Profile() {
	const [profileId, setProfileId] = useState<number | null>(null)
	const [user, setUser] = useState<any>(null)
	const [fullName, setFullName] = useState('')
	const [bio, setBio] = useState('')
	const [requiredSkills, setRequiredSkills] = useState<string[]>([])
	const [experienceLevel, setExperienceLevel] = useState('')
	const [imageUrl, setImageUrl] = useState<string | null>(null)
	const [loading, setLoading] = useState(true)
	const [saving, setSaving] = useState(false)
	const [saved, setSaved] = useState('')
	const [paymentModalOpen, setPaymentModalOpen] = useState(false)
	
	// Social Links
	const [facebookUrl, setFacebookUrl] = useState('')
	const [linkedinUrl, setLinkedinUrl] = useState('')
	const [fiverrUrl, setFiverrUrl] = useState('')
	const [upworkUrl, setUpworkUrl] = useState('')
	const [portfolioUrl, setPortfolioUrl] = useState('')
	
	// Lists
	const [experiences, setExperiences] = useState<Experience[]>([])
	const [educations, setEducations] = useState<Education[]>([])
	const [certificates, setCertificates] = useState<Certificate[]>([])
	
	// Forms
	const [showExpForm, setShowExpForm] = useState(false)
	const [showEduForm, setShowEduForm] = useState(false)
	const [showCertForm, setShowCertForm] = useState(false)
	const [editingExp, setEditingExp] = useState<Experience | null>(null)
	const [editingEdu, setEditingEdu] = useState<Education | null>(null)
	const [editingCert, setEditingCert] = useState<Certificate | null>(null)
	
	// Skill autocomplete
	const [skillInput, setSkillInput] = useState('')
	const [skillSuggestionsVisible, setSkillSuggestionsVisible] = useState(false)
	const filteredSkills = skillInput ? skillSuggestions.filter(s => 
		s.toLowerCase().includes(skillInput.toLowerCase())
	).slice(0, 10) : []
	
	const fileInputRef = useRef<HTMLInputElement>(null)
	const skillInputRef = useRef<HTMLInputElement>(null)

	useEffect(() => {
		loadProfile()
	}, [])

	async function loadProfile() {
		try {
			const { data } = await api.get('/profiles/me/')
			setProfileId(data.id)
			setUser(data.user)
			setFullName(data.full_name || '')
			setBio(data.bio || '')
			setRequiredSkills(data.required_skills ? data.required_skills.split(',').map((s: string) => s.trim()).filter(Boolean) : [])
			setExperienceLevel(data.experience_level || '')
			setFacebookUrl(data.facebook_url || '')
			setLinkedinUrl(data.linkedin_url || '')
			setFiverrUrl(data.fiverr_url || '')
			setUpworkUrl(data.upwork_url || '')
			setPortfolioUrl(data.portfolio_url || '')
			setExperiences(data.experiences || [])
			setEducations(data.educations || [])
			setCertificates(data.certificates || [])
			if (data.image) {
				const imagePath = data.image.startsWith('http') 
					? data.image 
					: `${API_BASE.replace('/api', '')}${data.image}`
				setImageUrl(imagePath)
			}
		} finally {
			setLoading(false)
		}
	}

	async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
		const file = e.target.files?.[0]
		if (!file || !profileId) return
		if (!file.type.startsWith('image/')) {
			setSaved('Please select an image file')
			setTimeout(() => setSaved(''), 3000)
			return
		}
		if (file.size > 5 * 1024 * 1024) {
			setSaved('Image size must be less than 5MB')
			setTimeout(() => setSaved(''), 3000)
			return
		}
		const formData = new FormData()
		formData.append('image', file)
		try {
			setSaving(true)
			const token = localStorage.getItem('access')
			const { data } = await api.patch(`/profiles/${profileId}/`, formData, {
				headers: { Authorization: `Bearer ${token}` },
			})
			if (data.image) {
				const imagePath = data.image.startsWith('http') 
					? data.image 
					: `${API_BASE.replace('/api', '')}${data.image}`
				setImageUrl(imagePath)
			}
			setSaved('Photo updated successfully')
			setTimeout(() => setSaved(''), 3000)
		} catch (err: any) {
			setSaving(false)
		}
	}

	async function saveProfile(e?: React.FormEvent) {
		if (e) e.preventDefault()
		if (!profileId) return
		setSaving(true)
		try {
			await api.patch(`/profiles/${profileId}/`, {
				full_name: fullName,
				bio,
				required_skills: requiredSkills.join(', '),
				experience_level: experienceLevel,
				facebook_url: facebookUrl,
				linkedin_url: linkedinUrl,
				upwork_url: upworkUrl,
				portfolio_url: portfolioUrl,
			})
			setSaved('Profile saved successfully')
			setTimeout(() => setSaved(''), 3000)
		} catch (err: any) {
			setSaved(err?.response?.data?.detail || 'Failed to save profile')
		} finally {
			setSaving(false)
		}
	}

	function addSkill(skill: string) {
		if (skill && !requiredSkills.includes(skill)) {
			setRequiredSkills([...requiredSkills, skill])
			setSkillInput('')
		}
		setSkillSuggestionsVisible(false)
	}

	function removeSkill(skill: string) {
		setRequiredSkills(requiredSkills.filter(s => s !== skill))
	}

	async function saveExperience(exp: Experience) {
		try {
			if (editingExp?.id) {
				await api.patch(`/experiences/${editingExp.id}/`, exp)
			} else {
				await api.post('/experiences/', exp)
			}
			loadProfile()
			setShowExpForm(false)
			setEditingExp(null)
		} catch {}
	}

	async function deleteExperience(id: number) {
		if (confirm('Delete this experience?')) {
			await api.delete(`/experiences/${id}/`)
			loadProfile()
		}
	}

	async function saveEducation(edu: Education) {
		try {
			if (editingEdu?.id) {
				await api.patch(`/educations/${editingEdu.id}/`, edu)
			} else {
				await api.post('/educations/', edu)
			}
			loadProfile()
			setShowEduForm(false)
			setEditingEdu(null)
		} catch {}
	}

	async function deleteEducation(id: number) {
		if (confirm('Delete this education?')) {
			await api.delete(`/educations/${id}/`)
			loadProfile()
		}
	}

	async function saveCertificate(cert: Certificate) {
		try {
			if (editingCert?.id) {
				await api.patch(`/certificates/${editingCert.id}/`, cert)
			} else {
				await api.post('/certificates/', cert)
			}
			loadProfile()
			setShowCertForm(false)
			setEditingCert(null)
		} catch {}
	}

	async function deleteCertificate(id: number) {
		if (confirm('Delete this certificate?')) {
			await api.delete(`/certificates/${id}/`)
			loadProfile()
		}
	}

	if (loading) return <Layout><div className="p-6 text-neutral-300">Loading...</div></Layout>

	const currentTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })

	return (
		<Layout>
			<div className="space-y-6">
				{/* Upwork-style Profile Header Card */}
				<div className="rounded-lg bg-neutral-900 border border-neutral-800 shadow-sm p-6">
					<div className="flex items-start gap-6 relative">
						{/* Profile Picture with Green Online Dot */}
						<div className="relative group">
							<div className="relative">
								<div className="w-24 h-24 rounded-full overflow-hidden border-2 border-neutral-700 bg-neutral-800 flex items-center justify-center">
									{imageUrl ? (
										<img src={imageUrl} alt={user?.username} className="w-full h-full object-cover" />
									) : (
										<div className="w-full h-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-3xl font-bold text-white">
											{user?.username?.[0]?.toUpperCase() || 'U'}
										</div>
									)}
								</div>
								{/* Green Online Status Dot */}
								<div className="absolute top-0 left-0 w-5 h-5 bg-emerald-500 rounded-full border-2 border-neutral-900"></div>
								{/* Edit Icon */}
								<div 
									className="absolute -bottom-1 -right-1 w-7 h-7 bg-red-900 rounded-full flex items-center justify-center cursor-pointer shadow-md hover:bg-red-800 transition-colors"
									onClick={() => fileInputRef.current?.click()}
								>
									<svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
									</svg>
								</div>
								<input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
							</div>
							{saving && (
								<div className="absolute inset-0 rounded-full bg-black/60 flex items-center justify-center z-10">
									<span className="text-white text-xs font-medium">Uploading...</span>
								</div>
							)}
						</div>

						{/* User Info Section */}
						<div className="flex-1">
							<div className="flex items-start justify-between mb-3">
								<div>
									<h1 className="text-2xl font-bold text-white mb-2">{user?.username || 'User'}</h1>
									<div className="flex items-center gap-2 text-sm text-neutral-400">
										<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
										</svg>
										<span>{currentTime} local time</span>
									</div>
								</div>
							</div>

							{/* Action Buttons */}
							<div className="flex items-center gap-3 mt-4">
								<button className="px-4 py-2 rounded bg-red-900 text-white font-medium text-sm hover:bg-red-800 transition-colors">
									Profile settings
								</button>
							</div>

							{saved && (
								<div className={`mt-3 text-sm ${saved.includes('successfully') ? 'text-emerald-400' : 'text-rose-400'}`}>
									{saved}
								</div>
							)}
						</div>

						{/* Share Option - Bottom Right */}
						<button className="absolute bottom-0 right-0 flex items-center gap-1 text-sm text-neutral-400 hover:text-white transition-colors">
							<span>Share</span>
							<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
							</svg>
						</button>
					</div>
				</div>

				{/* Overview Section - Upwork Style */}
				<div className="rounded-lg bg-neutral-900 border border-neutral-800 shadow-sm p-6">
					<h2 className="text-lg font-semibold text-white mb-4">Overview</h2>
					<form onSubmit={saveProfile} className="space-y-5">
						<div>
							<label className="block text-sm font-medium text-neutral-300 mb-2">Full Name</label>
							<input 
								type="text"
								className="w-full rounded border border-neutral-700 bg-neutral-800 text-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500" 
								value={fullName} 
								onChange={(e)=>setFullName(e.target.value)} 
								placeholder="Enter your full name..."
							/>
						</div>
						<div>
							<label className="block text-sm font-medium text-neutral-300 mb-2">Professional Summary</label>
							<textarea 
								className="w-full rounded border border-neutral-700 bg-neutral-800 text-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 resize-none" 
								rows={8} 
								value={bio} 
								onChange={(e)=>setBio(e.target.value)} 
								placeholder="Write a compelling summary..."
							/>
						</div>
						<div>
							<label className="block text-sm font-medium text-neutral-300 mb-2">Experience Level</label>
							<select 
								className="w-full rounded border border-neutral-700 bg-neutral-800 text-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
								value={experienceLevel}
								onChange={(e)=>setExperienceLevel(e.target.value)}
							>
								<option value="">Select level</option>
								<option value="entry">Entry Level</option>
								<option value="intermediate">Intermediate</option>
								<option value="expert">Expert</option>
							</select>
						</div>
						<button type="submit" disabled={saving} className="rounded bg-red-900 px-6 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-red-800 disabled:opacity-50 transition-colors">
							{saving ? 'Saving...' : 'Save Changes'}
						</button>
					</form>
				</div>

				{/* Skills Section with Autocomplete - Upwork Style */}
				<div className="rounded-lg bg-neutral-900 border border-neutral-800 shadow-sm p-6">
					<h2 className="text-lg font-semibold text-white mb-4">Skills</h2>
					<div className="space-y-4">
						<div className="relative">
							<input
								ref={skillInputRef}
								type="text"
								className="w-full rounded border border-neutral-700 bg-neutral-800 text-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
								placeholder="Search or type a skill..."
								value={skillInput}
								onChange={(e) => {
									setSkillInput(e.target.value)
									setSkillSuggestionsVisible(true)
								}}
								onFocus={() => setSkillSuggestionsVisible(true)}
								onKeyDown={(e) => {
									if (e.key === 'Enter' && skillInput) {
										e.preventDefault()
										addSkill(skillInput)
									}
								}}
							/>
							{skillSuggestionsVisible && filteredSkills.length > 0 && (
								<div className="absolute z-10 w-full mt-1 bg-neutral-800 border border-neutral-700 rounded shadow-lg max-h-60 overflow-y-auto">
									{filteredSkills.map((skill) => (
										<button
											key={skill}
											type="button"
											className="w-full text-left px-4 py-2 text-sm text-neutral-300 hover:bg-neutral-700"
											onClick={() => addSkill(skill)}
										>
											{skill}
										</button>
									))}
								</div>
							)}
						</div>
						<div className="flex flex-wrap gap-2">
							{requiredSkills.map((skill) => (
								<span key={skill} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900/40 text-emerald-300 text-sm border border-emerald-700/30">
									{skill}
									<button onClick={() => removeSkill(skill)} className="hover:text-emerald-200">×</button>
								</span>
							))}
						</div>
					</div>
					<button onClick={saveProfile} className="mt-4 rounded bg-red-900 px-4 py-2 text-sm font-medium text-white hover:bg-red-800 transition-colors">
						Save Skills
					</button>
				</div>

				{/* Experience Section - Upwork Style */}
				<div className="rounded-lg bg-neutral-900 border border-neutral-800 shadow-sm p-6">
					<div className="flex items-center justify-between mb-4">
						<h2 className="text-lg font-semibold text-white">Work Experience</h2>
						<button onClick={() => { setShowExpForm(true); setEditingExp(null) }} className="px-4 py-2 rounded bg-red-900 text-white text-sm hover:bg-red-800 transition-colors">
							+ Add Experience
						</button>
					</div>
					{showExpForm && (
						<ExpForm exp={editingExp || { title: '', company: '', description: '', start_date: '', end_date: '', is_current: false }} 
							onSave={saveExperience} onCancel={() => { setShowExpForm(false); setEditingExp(null) }} />
					)}
					<div className="space-y-4 mt-4">
						{experiences.map((exp) => (
							<div key={exp.id} className="border border-neutral-700 rounded p-4 bg-neutral-800">
								<div className="flex justify-between items-start">
									<div className="flex-1">
										<h3 className="font-semibold text-white">{exp.title}</h3>
										<p className="text-neutral-300">{exp.company}</p>
										<p className="text-sm text-neutral-400">{new Date(exp.start_date).toLocaleDateString()} - {exp.is_current ? 'Present' : new Date(exp.end_date).toLocaleDateString()}</p>
										{exp.description && <p className="text-sm text-neutral-300 mt-2">{exp.description}</p>}
									</div>
									<div className="flex gap-2">
										<button onClick={() => { setEditingExp(exp); setShowExpForm(true) }} className="text-emerald-400 hover:text-emerald-300 text-sm">Edit</button>
										<button onClick={() => exp.id && deleteExperience(exp.id)} className="text-rose-400 hover:text-rose-300 text-sm">Delete</button>
									</div>
								</div>
							</div>
						))}
					</div>
				</div>

				{/* Education Section - Upwork Style */}
				<div className="rounded-lg bg-neutral-900 border border-neutral-800 shadow-sm p-6">
					<div className="flex items-center justify-between mb-4">
						<h2 className="text-lg font-semibold text-white">Education</h2>
						<button onClick={() => { setShowEduForm(true); setEditingEdu(null) }} className="px-4 py-2 rounded bg-red-900 text-white text-sm hover:bg-red-800 transition-colors">
							+ Add Education
						</button>
					</div>
					{showEduForm && (
						<EduForm edu={editingEdu || { degree: '', institution: '', field_of_study: '', description: '', start_date: '', end_date: '' }} 
							onSave={saveEducation} onCancel={() => { setShowEduForm(false); setEditingEdu(null) }} />
					)}
					<div className="space-y-4 mt-4">
						{educations.map((edu) => (
							<div key={edu.id} className="border border-neutral-700 rounded p-4 bg-neutral-800">
								<div className="flex justify-between items-start">
									<div className="flex-1">
										<h3 className="font-semibold text-white">{edu.degree}</h3>
										<p className="text-neutral-300">{edu.institution}</p>
										{edu.field_of_study && <p className="text-sm text-neutral-400">{edu.field_of_study}</p>}
										{edu.start_date && <p className="text-sm text-neutral-400">{new Date(edu.start_date).toLocaleDateString()} - {edu.end_date ? new Date(edu.end_date).toLocaleDateString() : 'Present'}</p>}
									</div>
									<div className="flex gap-2">
										<button onClick={() => { setEditingEdu(edu); setShowEduForm(true) }} className="text-emerald-400 hover:text-emerald-300 text-sm">Edit</button>
										<button onClick={() => edu.id && deleteEducation(edu.id)} className="text-rose-400 hover:text-rose-300 text-sm">Delete</button>
									</div>
								</div>
							</div>
						))}
					</div>
				</div>

				{/* Certificates Section - Upwork Style */}
				<div className="rounded-lg bg-neutral-900 border border-neutral-800 shadow-sm p-6">
					<div className="flex items-center justify-between mb-4">
						<h2 className="text-lg font-semibold text-white">Certifications & Courses</h2>
						<button onClick={() => { setShowCertForm(true); setEditingCert(null) }} className="px-4 py-2 rounded bg-red-900 text-white text-sm hover:bg-red-800 transition-colors">
							+ Add Certificate
						</button>
					</div>
					{showCertForm && (
						<CertForm cert={editingCert || { name: '', issuing_organization: '', issue_date: '', expiry_date: '', credential_id: '', credential_url: '' }} 
							onSave={saveCertificate} onCancel={() => { setShowCertForm(false); setEditingCert(null) }} />
					)}
					<div className="space-y-4 mt-4">
						{certificates.map((cert) => (
							<div key={cert.id} className="border border-neutral-700 rounded p-4 bg-neutral-800">
								<div className="flex justify-between items-start">
									<div className="flex-1">
										<h3 className="font-semibold text-white">{cert.name}</h3>
										<p className="text-neutral-300">{cert.issuing_organization}</p>
										{cert.issue_date && <p className="text-sm text-neutral-400">Issued: {new Date(cert.issue_date).toLocaleDateString()}</p>}
										{cert.credential_id && <p className="text-sm text-neutral-400">ID: {cert.credential_id}</p>}
									</div>
									<div className="flex gap-2">
										<button onClick={() => { setEditingCert(cert); setShowCertForm(true) }} className="text-emerald-400 hover:text-emerald-300 text-sm">Edit</button>
										<button onClick={() => cert.id && deleteCertificate(cert.id)} className="text-rose-400 hover:text-rose-300 text-sm">Delete</button>
									</div>
								</div>
							</div>
						))}
					</div>
				</div>

				{/* Social Links - Upwork Style */}
				<div className="rounded-lg bg-neutral-900 border border-neutral-800 shadow-sm p-6">
					<h2 className="text-lg font-semibold text-white mb-4">Social Links</h2>
					<form onSubmit={saveProfile} className="grid md:grid-cols-2 gap-4">
						<div>
							<label className="block text-sm font-medium text-neutral-300 mb-2">Facebook</label>
							<input type="url" className="w-full rounded border border-neutral-700 bg-neutral-800 text-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500" value={facebookUrl} onChange={(e)=>setFacebookUrl(e.target.value)} placeholder="https://facebook.com/..." />
						</div>
						<div>
							<label className="block text-sm font-medium text-neutral-300 mb-2">LinkedIn</label>
							<input type="url" className="w-full rounded border border-neutral-700 bg-neutral-800 text-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500" value={linkedinUrl} onChange={(e)=>setLinkedinUrl(e.target.value)} placeholder="https://linkedin.com/in/..." />
						</div>
						<div>
							<label className="block text-sm font-medium text-neutral-300 mb-2">Fiverr</label>
							<input type="url" className="w-full rounded border border-neutral-700 bg-neutral-800 text-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500" value={fiverrUrl} onChange={(e)=>setFiverrUrl(e.target.value)} placeholder="https://fiverr.com/..." />
						</div>
						<div>
							<label className="block text-sm font-medium text-neutral-300 mb-2">Upwork</label>
							<input type="url" className="w-full rounded border border-neutral-700 bg-neutral-800 text-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500" value={upworkUrl} onChange={(e)=>setUpworkUrl(e.target.value)} placeholder="https://upwork.com/freelancers/..." />
						</div>
						<div className="md:col-span-2">
							<label className="block text-sm font-medium text-neutral-300 mb-2">Portfolio Website</label>
							<input type="url" className="w-full rounded border border-neutral-700 bg-neutral-800 text-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500" value={portfolioUrl} onChange={(e)=>setPortfolioUrl(e.target.value)} placeholder="https://yourportfolio.com" />
						</div>
						<button type="submit" className="md:col-span-2 rounded bg-red-900 px-6 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-red-800 transition-colors">
							Save Social Links
						</button>
					</form>
				</div>
			</div>

			<PaymentModal
				isOpen={paymentModalOpen}
				onClose={() => setPaymentModalOpen(false)}
				onPaymentSuccess={() => {
					setSaved('Payment successful! Your account has been upgraded to Premium.')
					setTimeout(() => setSaved(''), 3000)
					setPaymentModalOpen(false)
				}}
			/>
		</Layout>
	)
}

function ExpForm({ exp, onSave, onCancel }: { exp: Experience; onSave: (exp: Experience) => void; onCancel: () => void }) {
	const [form, setForm] = useState(exp)
	return (
		<div className="border border-neutral-700 rounded p-4 bg-neutral-800 mb-4">
			<div className="grid md:grid-cols-2 gap-4">
				<input className="rounded border border-neutral-700 bg-neutral-800 text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" placeholder="Job Title" value={form.title} onChange={(e)=>setForm({...form, title: e.target.value})} />
				<input className="rounded border border-neutral-700 bg-neutral-800 text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" placeholder="Company" value={form.company} onChange={(e)=>setForm({...form, company: e.target.value})} />
				<input type="date" className="rounded border border-neutral-700 bg-neutral-800 text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" value={form.start_date} onChange={(e)=>setForm({...form, start_date: e.target.value})} />
				<div className="flex items-center gap-2">
					<input type="date" className="flex-1 rounded border border-neutral-700 bg-neutral-800 text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" value={form.end_date} onChange={(e)=>setForm({...form, end_date: e.target.value})} disabled={form.is_current} />
					<label className="text-sm text-neutral-300 flex items-center gap-2">
						<input type="checkbox" checked={form.is_current} onChange={(e)=>setForm({...form, is_current: e.target.checked, end_date: e.target.checked ? '' : form.end_date})} />
						Current
					</label>
				</div>
				<textarea className="md:col-span-2 rounded border border-neutral-700 bg-neutral-800 text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" rows={3} placeholder="Description" value={form.description} onChange={(e)=>setForm({...form, description: e.target.value})} />
			</div>
			<div className="flex gap-2 mt-4">
				<button onClick={() => onSave(form)} className="px-4 py-2 rounded bg-red-900 text-white text-sm hover:bg-red-800">Save</button>
				<button onClick={onCancel} className="px-4 py-2 rounded border border-neutral-700 text-neutral-300 text-sm hover:bg-neutral-700">Cancel</button>
			</div>
		</div>
	)
}

function EduForm({ edu, onSave, onCancel }: { edu: Education; onSave: (edu: Education) => void; onCancel: () => void }) {
	const [form, setForm] = useState(edu)
	return (
		<div className="border border-neutral-700 rounded p-4 bg-neutral-800 mb-4">
			<div className="grid md:grid-cols-2 gap-4">
				<input className="rounded border border-neutral-700 bg-neutral-800 text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" placeholder="Degree" value={form.degree} onChange={(e)=>setForm({...form, degree: e.target.value})} />
				<input className="rounded border border-neutral-700 bg-neutral-800 text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" placeholder="Institution" value={form.institution} onChange={(e)=>setForm({...form, institution: e.target.value})} />
				<input className="rounded border border-neutral-700 bg-neutral-800 text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" placeholder="Field of Study" value={form.field_of_study} onChange={(e)=>setForm({...form, field_of_study: e.target.value})} />
				<input type="date" className="rounded border border-neutral-700 bg-neutral-800 text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" placeholder="Start Date" value={form.start_date} onChange={(e)=>setForm({...form, start_date: e.target.value})} />
				<input type="date" className="rounded border border-neutral-700 bg-neutral-800 text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" placeholder="End Date" value={form.end_date} onChange={(e)=>setForm({...form, end_date: e.target.value})} />
				<textarea className="md:col-span-2 rounded border border-neutral-700 bg-neutral-800 text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" rows={2} placeholder="Description" value={form.description} onChange={(e)=>setForm({...form, description: e.target.value})} />
			</div>
			<div className="flex gap-2 mt-4">
				<button onClick={() => onSave(form)} className="px-4 py-2 rounded bg-red-900 text-white text-sm hover:bg-red-800">Save</button>
				<button onClick={onCancel} className="px-4 py-2 rounded border border-neutral-700 text-neutral-300 text-sm hover:bg-neutral-700">Cancel</button>
			</div>
		</div>
	)
}

function CertForm({ cert, onSave, onCancel }: { cert: Certificate; onSave: (cert: Certificate) => void; onCancel: () => void }) {
	const [form, setForm] = useState(cert)
	return (
		<div className="border border-neutral-700 rounded p-4 bg-neutral-800 mb-4">
			<div className="grid md:grid-cols-2 gap-4">
				<input className="rounded border border-neutral-700 bg-neutral-800 text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" placeholder="Certificate Name" value={form.name} onChange={(e)=>setForm({...form, name: e.target.value})} />
				<input className="rounded border border-neutral-700 bg-neutral-800 text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" placeholder="Issuing Organization" value={form.issuing_organization} onChange={(e)=>setForm({...form, issuing_organization: e.target.value})} />
				<input type="date" className="rounded border border-neutral-700 bg-neutral-800 text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" placeholder="Issue Date" value={form.issue_date} onChange={(e)=>setForm({...form, issue_date: e.target.value})} />
				<input type="date" className="rounded border border-neutral-700 bg-neutral-800 text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" placeholder="Expiry Date" value={form.expiry_date} onChange={(e)=>setForm({...form, expiry_date: e.target.value})} />
				<input className="rounded border border-neutral-700 bg-neutral-800 text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" placeholder="Credential ID" value={form.credential_id} onChange={(e)=>setForm({...form, credential_id: e.target.value})} />
				<input type="url" className="rounded border border-neutral-700 bg-neutral-800 text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" placeholder="Credential URL" value={form.credential_url} onChange={(e)=>setForm({...form, credential_url: e.target.value})} />
			</div>
			<div className="flex gap-2 mt-4">
				<button onClick={() => onSave(form)} className="px-4 py-2 rounded bg-red-900 text-white text-sm hover:bg-red-800">Save</button>
				<button onClick={onCancel} className="px-4 py-2 rounded border border-neutral-700 text-neutral-300 text-sm hover:bg-neutral-700">Cancel</button>
			</div>
		</div>
	)
}
