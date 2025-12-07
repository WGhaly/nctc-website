'use client'

import { usePathname } from 'next/navigation'
import Navbar from './Navbar'

export default function ConditionalNavbar() {
  const pathname = usePathname()
  
  // Hide navbar on admin pages
  const isAdminPage = pathname?.startsWith('/nctc-admin-secure-portal') || 
                      pathname?.startsWith('/nctc-secure-dashboard-2024')
  
  if (isAdminPage) return null
  
  return <Navbar />
}
