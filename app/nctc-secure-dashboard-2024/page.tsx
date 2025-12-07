'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { 
  Users, Trash2,
  LogOut, AlertCircle
} from 'lucide-react'

interface Contact {
  id: string
  name: string
  email: string
  organization: string
  stakeholderType: string
  message: string
  createdAt: string
  status: 'new' | 'reviewed' | 'responded'
}

export default function SecureDashboard() {
  const [contacts, setContacts] = useState<Contact[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const contactsRes = await fetch('/api/admin/contacts')

      if (!contactsRes.ok) {
        router.push('/nctc-admin-secure-portal')
        return
      }

      const contactsData = await contactsRes.json()
      setContacts(Array.isArray(contactsData) ? contactsData : [])
    } catch (error) {
      console.error('Failed to fetch data:', error)
      setContacts([])
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/')
  }

  const updateContactStatus = async (id: string, status: Contact['status']) => {
    await fetch('/api/admin/contacts', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status })
    })
    fetchData()
  }

  const deleteContact = async (id: string) => {
    if (!confirm('Are you sure you want to delete this contact?')) return
    
    await fetch(`/api/admin/contacts?id=${id}`, { method: 'DELETE' })
    fetchData()
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#2C5DAA] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#343A40]">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-[#112034] to-[#2C5DAA] text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-gray-100 px-4 py-2 rounded-lg">
                <Image 
                  src="/nctc-logo.png" 
                  alt="NCTC" 
                  width={120} 
                  height={32}
                  className="h-8 w-auto"
                />
              </div>
              <div className="border-l border-white/30 pl-4">
                <h1 className="text-xl font-bold">Admin Dashboard</h1>
                <p className="text-white/80 text-xs">Secure Management Portal</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl shadow p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Contact Requests</p>
                <p className="text-3xl font-bold text-[#112034]">{contacts.length}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl shadow p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">New / Unreviewed</p>
                <p className="text-3xl font-bold text-[#112034]">
                  {contacts.filter(c => c.status === 'new').length}
                </p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Contact Requests */}
        <div className="bg-white rounded-xl shadow mb-6">
          <div className="border-b border-gray-200 px-6 py-4">
            <h2 className="text-xl font-bold text-[#112034] flex items-center gap-2">
              <Users className="w-5 h-5" />
              Contact Requests
            </h2>
          </div>

          <div className="p-6">
            {contacts.length === 0 ? (
              <p className="text-center text-gray-500 py-8">No contact requests yet</p>
            ) : (
              <div className="space-y-4">
                {contacts.map((contact) => (
                  <div key={contact.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold text-[#112034]">{contact.name}</h3>
                        <p className="text-sm text-gray-600">{contact.email} • {contact.organization}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          value={contact.status}
                          onChange={(e) => updateContactStatus(contact.id, e.target.value as Contact['status'])}
                          className="text-sm border border-gray-300 rounded px-2 py-1"
                        >
                          <option value="new">New</option>
                          <option value="reviewed">Reviewed</option>
                          <option value="responded">Responded</option>
                        </select>
                        <button
                          onClick={() => deleteContact(contact.id)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-gray-700 mb-2">{contact.message}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(contact.createdAt).toLocaleString()} • {contact.stakeholderType}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
