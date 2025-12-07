'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

interface Visit {
  id: string
  page: string
  timestamp: string
  userAgent: string
  ip: string
}

export default function AdminPage() {
  const [visits, setVisits] = useState<Visit[]>([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    total: 0,
    today: 0,
    thisWeek: 0,
    uniquePages: 0
  })

  useEffect(() => {
    fetchAnalytics()
  }, [])

  const fetchAnalytics = async () => {
    try {
      const response = await fetch('/api/analytics/track')
      const data = await response.json()
      setVisits(data.visits || [])
      calculateStats(data.visits || [])
    } catch (error) {
      console.error('Failed to fetch analytics:', error)
    } finally {
      setLoading(false)
    }
  }

  const calculateStats = (visitsData: Visit[]) => {
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)

    const todayVisits = visitsData.filter(v => new Date(v.timestamp) >= today).length
    const weekVisits = visitsData.filter(v => new Date(v.timestamp) >= weekAgo).length
    const uniquePages = new Set(visitsData.map(v => v.page)).size

    setStats({
      total: visitsData.length,
      today: todayVisits,
      thisWeek: weekVisits,
      uniquePages
    })
  }

  const getPageVisits = () => {
    const pageCounts: { [key: string]: number } = {}
    visits.forEach(visit => {
      pageCounts[visit.page] = (pageCounts[visit.page] || 0) + 1
    })
    return Object.entries(pageCounts)
      .sort((a, b) => b[1] - a[1])
      .map(([page, count]) => ({ page, count }))
  }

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
          <h1 className="text-4xl font-bold text-blue-900">Admin Dashboard</h1>
          <div className="space-x-4">
            <Link 
              href="/admin/contacts" 
              className="px-6 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition"
            >
              View Contacts
            </Link>
            <Link 
              href="/" 
              className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
            >
              Back to Site
            </Link>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-500 text-sm font-medium mb-2">Total Visits</h3>
            <p className="text-3xl font-bold text-blue-900">{stats.total}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-500 text-sm font-medium mb-2">Today</h3>
            <p className="text-3xl font-bold text-green-600">{stats.today}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-500 text-sm font-medium mb-2">This Week</h3>
            <p className="text-3xl font-bold text-purple-600">{stats.thisWeek}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-500 text-sm font-medium mb-2">Unique Pages</h3>
            <p className="text-3xl font-bold text-orange-600">{stats.uniquePages}</p>
          </div>
        </div>

        {/* Page Views */}
        <div className="bg-white rounded-lg shadow mb-8 p-6">
          <h2 className="text-2xl font-bold text-blue-900 mb-4">Page Views</h2>
          <div className="space-y-3">
            {getPageVisits().map((item, index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <span className="font-medium text-gray-700">{item.page}</span>
                <span className="px-4 py-1 bg-blue-100 text-blue-900 rounded-full font-semibold">
                  {item.count} visits
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Visits */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-bold text-blue-900 mb-4">Recent Visits</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Page</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Timestamp</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">IP</th>
                </tr>
              </thead>
              <tbody>
                {visits.slice().reverse().slice(0, 20).map((visit) => (
                  <tr key={visit.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">{visit.page}</td>
                    <td className="py-3 px-4">{new Date(visit.timestamp).toLocaleString()}</td>
                    <td className="py-3 px-4 text-gray-600">{visit.ip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
