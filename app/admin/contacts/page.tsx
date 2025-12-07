'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

interface Contact {
  id: string
  name: string
  email: string
  organization: string
  stakeholderType: string
  message: string
  submittedAt: string
  status: string
}

export default function ContactsAdminPage() {
  const [contacts, setContacts] = useState<Contact[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<string>('all')

  useEffect(() => {
    fetchContacts()
  }, [])

  const fetchContacts = async () => {
    try {
      const response = await fetch('/api/contact')
      const data = await response.json()
      setContacts(data.contacts || [])
    } catch (error) {
      console.error('Failed to fetch contacts:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredContacts = filter === 'all' 
    ? contacts 
    : contacts.filter(c => c.stakeholderType === filter)

  const getStakeholderCounts = () => {
    const counts: { [key: string]: number } = {}
    contacts.forEach(contact => {
      counts[contact.stakeholderType] = (counts[contact.stakeholderType] || 0) + 1
    })
    return counts
  }

  const stakeholderCounts = getStakeholderCounts()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="loader"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex justify-between items-center">
          <h1 className="text-4xl font-bold text-blue-900">Contact Submissions</h1>
          <div className="space-x-4">
            <Link 
              href="/admin" 
              className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
            >
              View Analytics
            </Link>
            <Link 
              href="/" 
              className="px-6 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition"
            >
              Back to Site
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-6 gap-4 mb-8">
          <div className="bg-white p-4 rounded-lg shadow text-center">
            <h3 className="text-gray-500 text-sm mb-1">Total</h3>
            <p className="text-2xl font-bold text-blue-900">{contacts.length}</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow text-center">
            <h3 className="text-gray-500 text-sm mb-1">Researchers</h3>
            <p className="text-2xl font-bold text-green-600">{stakeholderCounts['researcher'] || 0}</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow text-center">
            <h3 className="text-gray-500 text-sm mb-1">Industry</h3>
            <p className="text-2xl font-bold text-purple-600">{stakeholderCounts['industry'] || 0}</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow text-center">
            <h3 className="text-gray-500 text-sm mb-1">Investors</h3>
            <p className="text-2xl font-bold text-orange-600">{stakeholderCounts['investor'] || 0}</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow text-center">
            <h3 className="text-gray-500 text-sm mb-1">Universities</h3>
            <p className="text-2xl font-bold text-red-600">{stakeholderCounts['university'] || 0}</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow text-center">
            <h3 className="text-gray-500 text-sm mb-1">Other</h3>
            <p className="text-2xl font-bold text-gray-600">{stakeholderCounts['other'] || 0}</p>
          </div>
        </div>

        {/* Filter */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Type:</label>
          <select 
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Types</option>
            <option value="researcher">Researcher / Academic</option>
            <option value="industry">Industry Partner</option>
            <option value="investor">Investor</option>
            <option value="university">University Representative</option>
            <option value="media">Media / Press</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Contacts List */}
        <div className="space-y-4">
          {filteredContacts.slice().reverse().map((contact) => (
            <div key={contact.id} className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-blue-900">{contact.name}</h3>
                  <p className="text-gray-600">{contact.email}</p>
                  {contact.organization && (
                    <p className="text-gray-500 text-sm">{contact.organization}</p>
                  )}
                </div>
                <div className="text-right">
                  <span className="inline-block px-3 py-1 bg-blue-100 text-blue-900 rounded-full text-sm font-medium">
                    {contact.stakeholderType}
                  </span>
                  <p className="text-gray-500 text-sm mt-2">
                    {new Date(contact.submittedAt).toLocaleString()}
                  </p>
                </div>
              </div>
              <div className="border-t pt-4">
                <h4 className="font-semibold text-gray-700 mb-2">Message:</h4>
                <p className="text-gray-700 whitespace-pre-wrap">{contact.message}</p>
              </div>
            </div>
          ))}

          {filteredContacts.length === 0 && (
            <div className="bg-white rounded-lg shadow p-12 text-center">
              <p className="text-gray-500 text-lg">No contact submissions yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
