'use client'
import { useState, useEffect } from 'react'
import { Search, MapPin, Briefcase, Clock, DollarSign, Moon, Sun, Plus, X, Building2 } from 'lucide-react'

interface Job {
  id: string
  title: string
  company: string
  location: string
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Remote'
  category: string
  salary: string
  description: string
  requirements: string[]
  postedAt: string
  applications: number
}

const sampleJobs: Job[] = [
  { id: '1', title: 'Senior React Developer', company: 'TechCorp', location: 'San Francisco, CA', type: 'Full-time', category: 'Engineering', salary: '$120k - $150k', description: 'We are looking for an experienced React developer to join our team.', requirements: ['5+ years React', 'TypeScript', 'Node.js'], postedAt: '2024-01-10', applications: 24 },
  { id: '2', title: 'Product Designer', company: 'DesignHub', location: 'New York, NY', type: 'Full-time', category: 'Design', salary: '$90k - $120k', description: 'Join our design team to create beautiful user experiences.', requirements: ['Figma', 'UI/UX', '3+ years experience'], postedAt: '2024-01-12', applications: 18 },
  { id: '3', title: 'DevOps Engineer', company: 'CloudScale', location: 'Remote', type: 'Remote', category: 'Engineering', salary: '$100k - $140k', description: 'Help us scale our infrastructure to millions of users.', requirements: ['AWS', 'Kubernetes', 'CI/CD'], postedAt: '2024-01-14', applications: 31 },
  { id: '4', title: 'Marketing Manager', company: 'GrowthCo', location: 'Austin, TX', type: 'Full-time', category: 'Marketing', salary: '$80k - $100k', description: 'Lead our marketing efforts and drive growth.', requirements: ['SEO', 'Content Marketing', 'Analytics'], postedAt: '2024-01-15', applications: 12 },
  { id: '5', title: 'Flutter Developer', company: 'MobileFirst', location: 'London, UK', type: 'Contract', category: 'Engineering', salary: '$70/hr', description: 'Build cross-platform mobile apps with Flutter.', requirements: ['Flutter', 'Dart', 'Firebase'], postedAt: '2024-01-16', applications: 8 },
]

const categories = ['All', 'Engineering', 'Design', 'Marketing', 'Sales', 'Support']
const types = ['All', 'Full-time', 'Part-time', 'Contract', 'Remote']

export default function Home() {
  const [jobs, setJobs] = useState<Job[]>(sampleJobs)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [type, setType] = useState('All')
  const [darkMode, setDarkMode] = useState(true)
  const [selectedJob, setSelectedJob] = useState<Job | null>(null)
  const [showPostForm, setShowPostForm] = useState(false)

  const filteredJobs = jobs.filter(job => {
    const matchSearch = job.title.toLowerCase().includes(search.toLowerCase()) || job.company.toLowerCase().includes(search.toLowerCase())
    const matchCategory = category === 'All' || job.category === category
    const matchType = type === 'All' || job.type === type
    return matchSearch && matchCategory && matchType
  })

  const applyToJob = (jobId: string) => {
    setJobs(prev => prev.map(j => j.id === jobId ? { ...j, applications: j.applications + 1 } : j))
    alert('Application submitted successfully!')
  }

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
        {/* Header */}
        <header className="bg-indigo-600 dark:bg-gray-800 text-white py-12">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2">
                <Briefcase size={32} />
                <h1 className="text-2xl font-bold">JobBoard</h1>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setShowPostForm(true)} className="flex items-center gap-2 px-4 py-2 bg-white/20 rounded-lg hover:bg-white/30">
                  <Plus size={18} /> Post Job
                </button>
                <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-lg bg-white/20 hover:bg-white/30">
                  {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                </button>
              </div>
            </div>
            <h2 className="text-3xl font-bold mb-4">Find Your Dream Job</h2>
            <div className="flex gap-4 flex-wrap">
              <div className="flex-1 min-w-[200px] relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search jobs or companies..."
                  className="w-full pl-10 pr-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-300"
                />
              </div>
              <select value={category} onChange={(e) => setCategory(e.target.value)} className="px-4 py-3 rounded-lg text-gray-900">
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <select value={type} onChange={(e) => setType(e.target.value)} className="px-4 py-3 rounded-lg text-gray-900">
                {types.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-6xl mx-auto px-4 py-8">
          <p className="text-gray-600 dark:text-gray-400 mb-4">{filteredJobs.length} jobs found</p>
          
          <div className="grid gap-4">
            {filteredJobs.map(job => (
              <div key={job.id} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-md transition cursor-pointer" onClick={() => setSelectedJob(job)}>
                <div className="flex items-start justify-between">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center">
                      <Building2 className="text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{job.title}</h3>
                      <p className="text-gray-600 dark:text-gray-400">{job.company}</p>
                      <div className="flex flex-wrap gap-3 mt-2 text-sm text-gray-500 dark:text-gray-400">
                        <span className="flex items-center gap-1"><MapPin size={14} />{job.location}</span>
                        <span className="flex items-center gap-1"><Clock size={14} />{job.type}</span>
                        <span className="flex items-center gap-1"><DollarSign size={14} />{job.salary}</span>
                      </div>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs ${job.type === 'Remote' ? 'bg-green-100 text-green-700' : 'bg-indigo-100 text-indigo-700'}`}>
                    {job.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </main>

        {/* Job Detail Modal */}
        {selectedJob && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{selectedJob.title}</h2>
                    <p className="text-gray-600 dark:text-gray-400">{selectedJob.company}</p>
                  </div>
                  <button onClick={() => setSelectedJob(null)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                    <X size={20} className="text-gray-500" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-3 mb-6 text-sm">
                  <span className="flex items-center gap-1 px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-gray-600 dark:text-gray-300"><MapPin size={14} />{selectedJob.location}</span>
                  <span className="flex items-center gap-1 px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-gray-600 dark:text-gray-300"><Clock size={14} />{selectedJob.type}</span>
                  <span className="flex items-center gap-1 px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-gray-600 dark:text-gray-300"><DollarSign size={14} />{selectedJob.salary}</span>
                </div>
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Description</h3>
                  <p className="text-gray-600 dark:text-gray-400">{selectedJob.description}</p>
                </div>
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Requirements</h3>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                    {selectedJob.requirements.map((req, i) => <li key={i}>{req}</li>)}
                  </ul>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{selectedJob.applications} applications</span>
                  <button onClick={() => { applyToJob(selectedJob.id); setSelectedJob(null); }} className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium">
                    Apply Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
