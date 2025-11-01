import { useState } from 'react'
import { demo_backend } from '../../../declarations/demo_backend'
import { createFileRoute } from '@tanstack/react-router'
import ProtectedRoute from '../components/ProtectedRoute'
import { useAuth } from '../context/AuthContext'

export const Route = createFileRoute('/create_blog')({
    component: () => (
        <ProtectedRoute>
            <CreateBlog />
        </ProtectedRoute>
    ),
})


const CreateBlog = () => {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  
  const {user} = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const result = await demo_backend.create_blog(title, description, user?.id)
      console.log("Blog created:", result)
      setMessage('✅ Blog created successfully!')
      setTitle('')
      setDescription('')
    } catch (err) {
      console.error(err)
      setMessage(`❌ Failed to create blog: ${err.message || err}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex justify-center items-center bg-slate-50 dark:bg-slate-900">
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-slate-800 shadow-xl p-8 rounded-2xl w-full max-w-md border border-slate-200 dark:border-slate-700 space-y-6"
      >
        <h2 className="text-2xl font-bold text-center text-slate-800 dark:text-slate-100">
          Create a New Blog
        </h2>

        <div>
          <label className="block text-sm text-slate-700 dark:text-slate-300 mb-1">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full p-2 rounded border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block text-sm text-slate-700 dark:text-slate-300 mb-1">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            className="w-full p-2 rounded border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            rows="4"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 rounded transition-colors disabled:opacity-50"
        >
          {loading ? 'Creating...' : 'Create Blog'}
        </button>

        {message && (
          <p className="text-center text-sm text-slate-600 dark:text-slate-300 mt-2">
            {message}
          </p>
        )}
      </form>
    </div>
  )
}

export default CreateBlog
