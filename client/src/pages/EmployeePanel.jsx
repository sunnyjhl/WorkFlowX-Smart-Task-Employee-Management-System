import { useState, useEffect } from 'react'
import { api } from '../utils/api'
import { mockTasks } from '../utils/mockData'
import TaskCard from '../components/TaskCard'
import TaskForm from '../components/TaskForm'
import { Plus, Check, Play, X } from 'lucide-react'
import toast from 'react-hot-toast'

const EmployeePanel = () => {
  const [tasks, setTasks] = useState(mockTasks.filter(t => t.assignedTo === '2')) // Mock assigned
  const [showForm, setShowForm] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadTasks()
  }, [])

  const loadTasks = async () => {
    try {
      setLoading(true)
      const res = await api.get('/tasks')
      setTasks(res.data || mockTasks)
    } catch {
      setTasks(mockTasks)
    } finally {
      setLoading(false)
    }
  }

  const updateTaskStatus = async (taskId, newStatus) => {
    try {
      const updatedTask = { ...tasks.find(t => t._id === taskId), status: newStatus }
      await api.put(`/tasks/${taskId}`, updatedTask)
      setTasks(tasks.map(t => t._id === taskId ? updatedTask : t))
      toast.success(`Status updated to ${newStatus.replace('-', ' ')}`)
    } catch (error) {
      toast.error('Update failed')
    }
  }

  const handleFormSubmit = async (data) => {
    try {
      if (editingTask) {
        // Update
        await api.put(`/tasks/${editingTask._id}`, data)
        toast.success('Task updated')
      }
      setTasks([...tasks, { ...data, _id: Date.now().toString(), status: 'pending' }])
      toast.success('Task created')
      setShowForm(false)
      setEditingTask(null)
      loadTasks()
    } catch (error) {
      toast.error('Operation failed')
    }
  }

  return (
    <div className="p-6 lg:p-8 lg:ml-64">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Tasks</h1>
            <p className="text-gray-600 dark:text-gray-400">Manage your assigned tasks</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-8 py-3 rounded-xl shadow-lg hover:shadow-xl font-semibold transition-all flex items-center space-x-2"
          >
            <Plus className="h-5 w-5" />
            <span>New Task</span>
          </button>
        </div>

        {showForm && (
          <TaskForm
            onSubmit={handleFormSubmit}
            onCancel={() => {
              setShowForm(false)
              setEditingTask(null)
            }}
            initialData={editingTask}
            users={[]}
          />
        )}

        <div className="space-y-6">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
          ) : tasks.length === 0 ? (
            <div className="text-center py-20 bg-white/50 dark:bg-gray-900/50 rounded-2xl backdrop-blur-sm">
              <CheckCircle className="mx-auto h-16 w-16 text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No tasks assigned</h3>
              <p className="text-gray-500 dark:text-gray-400">You're all caught up! 🎉</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {tasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onUpdate={(task) => updateTaskStatus(task._id, task.status === 'done' ? 'in-progress' : task.status === 'in-progress' ? 'done' : 'in-progress')}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default EmployeePanel

