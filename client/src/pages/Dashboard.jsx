import React, { useEffect, useState } from 'react'
import { Gem, Sparkles } from 'lucide-react'
import { Protect, useAuth } from '@clerk/clerk-react'
import CreationItem from '../components/CreationItem'
import axios from 'axios'
import toast from 'react-hot-toast'
import { motion } from 'framer-motion'

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL

const Dashboard = () => {
  const [creations, setCreations] = useState([])
  const [loading, setLoading] = useState(true)
  const { getToken } = useAuth()

  const getDashboardData = async () => {
    try {
      const { data } = await axios.get('/api/user/get-user-creations', {
        headers: { Authorization: `Bearer ${await getToken()}` },
      })

      if (data.success) {
        setCreations(data.creations)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
    setLoading(false)
  }

  useEffect(() => {
    getDashboardData()
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="h-full overflow-y-scroll p-6 bg-gradient-to-br from-[#F5F9FF] to-[#ECF0F3]"
    >
      {/* Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Total Creations Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white/60 backdrop-blur-md border border-slate-200 rounded-xl shadow-md p-5 hover:shadow-lg transition-all"
        >
          <div className="flex justify-between items-center">
            <div>
              <p className="text-slate-500 text-sm font-medium">Total Creations</p>
              <h2 className="text-3xl font-bold text-slate-800 mt-1">{creations.length}</h2>
            </div>
            <div className="bg-gradient-to-br from-[#3588F2] to-[#0BB0D7] w-12 h-12 rounded-full flex items-center justify-center shadow-md">
              <Sparkles className="text-white w-5 h-5" />
            </div>
          </div>
        </motion.div>

        {/* Active Plan Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white/60 backdrop-blur-md border border-slate-200 rounded-xl shadow-md p-5 hover:shadow-lg transition-all"
        >
          <div className="flex justify-between items-center">
            <div>
              <p className="text-slate-500 text-sm font-medium">Active Plan</p>
              <h2 className="text-3xl font-bold text-slate-800 mt-1">
                <Protect plan="premium" fallback="Free">Premium</Protect>
              </h2>
            </div>
            <div className="bg-gradient-to-br from-[#FF61C5] to-[#9E53EE] w-12 h-12 rounded-full flex items-center justify-center shadow-md">
              <Gem className="text-white w-5 h-5" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Recent Creations */}
      {loading ? (
        <div className="flex justify-center items-center h-3/4">
          <div className="animate-spin rounded-full h-11 w-11 border-3 border-purple-500 border-t-transparent"></div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="space-y-4"
        >
          <h2 className="text-xl font-semibold text-slate-700">Recent Creations</h2>
          {creations.length === 0 ? (
            <p className="text-slate-500 text-sm">No creations yet. Start generating content!</p>
          ) : (
            creations.map((item) => <CreationItem key={item.id} item={item} />)
          )}
        </motion.div>
      )}
    </motion.div>
  )
}

export default Dashboard
