import { useState, useEffect } from 'react'
import { api } from '../utils/api'
import { mockUsers, mockTasks } from '../utils/mockData'
import TaskCard from '../components/TaskCard'
import TaskForm from '../components/TaskForm'
import { Plus, Trash2, UserPlus } from 'lucide-react'
import toast from 'react-hot-toast'

const AdminPanel = () => {
  const [tasks, setTasks] = useState(mockTasks)
  const [users, setUsers] = useState(mockUsers)
  const [showTaskForm, setShowTaskForm] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      setLoading(true)
      const [tasksRes, usersRes] = await Promise.all([
        api.get('/tasks'),
        api.get('/users')
      ])
      setTasks(tasksRes.data || mockTasks)
      setUsers(usersRes.data || mockUsers)
    } catch {
      // Offline mock
    } finally {
      setLoading(false)
    }
  }

  const deleteTask = async (taskId) => {
    try {
      await api.delete(`/tasks/${taskId}`)
      setTasks(tasks.filter(t => t._id !== taskId))
      toast.success('Task deleted')
    } catch {
      toast.error('Delete failed')
    }
  }

  const handleTaskSubmit = async (data) => {
    try {
      if (editingTask) {
        const res = await api.put(`/tasks/${editingTask._id}`, data)
        setTasks(tasks.map(t => t._id === editingTask._id ? res.data : t))
      } else {
        const res = await api.post('/tasks', data)
        setTasks([res.data, ...tasks])
      }
      toast.success(editingTask ? 'Task updated' : 'Task created')
      setShowTaskForm(false)
      setEditingTask(null)
      loadData()
    } catch (error) {
      toast.error('Operation failed')
    }
  }

  return (
    <div className="p-6 lg:p-8 lg:ml-64">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Tasks Section */}
          <div>
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Task Management</h1>
              <button
                onClick={() => setShowTaskForm(true)}
                className="bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white px-6 py-3 rounded-xl shadow-lg font-semibold transition-all flex items-center space-x-2"
              >
                <Plus className="h-5 w-5" />
                <span>New Task</span>
              </button>
            </div>

            {showTaskForm && (
              <TaskForm
                onSubmit={handleTaskSubmit}
                onCancel={() => {
                  setShowTaskForm(false)
                  setEditingTask(null)
                }}
                initialData={editingTask}
                users={users}
              />
            )}
          </div>

          {/* Users Summary */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Team ({users.length})</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {users.map((user) => (
                <div key={user._id} className="flex items-center p-4 bg-white/70 dark:bg-gray-900/70 rounded-xl backdrop-blur-sm border border-gray-200/50 shadow-md">
                  <div className="w-12 h-12 bg-gradient-to-br rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-xl font-bold text-white">{user.name.charAt(0).toUpperCase()}</span>
                  </div>
                  <div className="ml-4 flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 dark:text-white truncate">{user.name}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{user.email}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    user.role === 'admin' 
                      ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/50' 
                      : 'bg-green-100 text-green-800 dark:bg-green-900/50'
                  }`}>
                    {user.role.toUpperCase()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onDelete={deleteTask}
                onUpdate={(task) => setEditingTask(task)}
                isAdmin={true}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminPanel

