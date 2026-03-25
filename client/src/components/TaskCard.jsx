import { CheckCircle, Clock, AlertTriangle, Trash2, Edit3 } from 'lucide-react'

const TaskCard = ({ task, onUpdate, onDelete, isAdmin = false }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'done': return 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-200 border-green-200 dark:border-green-800/50'
      case 'in-progress': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-200 border-yellow-200 dark:border-yellow-800/50'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-800/50 dark:text-gray-200 border-gray-200 dark:border-gray-700/50'
    }
  }

  const priorityIcon = {
    high: AlertTriangle,
    medium: Clock,
    low: CheckCircle,
  }[task.priority || 'medium']

  return (
    <div className="group bg-white/70 dark:bg-gray-900/70 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 hover:border-primary-200/50">
      <div className="flex justify-between items-start mb-4">
        <div className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(task.status)}`}>
          {task.status?.replace('-', ' ')}
        </div>
        <div className={`p-1.5 rounded-lg ${task.priority === 'high' ? 'bg-red-100 dark:bg-red-900/50 text-red-800 dark:text-red-200' : 'bg-gray-100 dark:bg-gray-800/50 text-gray-600 dark:text-gray-400'}`}>
          <priorityIcon size={14} />
        </div>
      </div>

      <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-2 leading-tight group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
        {task.title}
      </h3>
      
      <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">{task.description}</p>

      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-500 dark:text-gray-400 flex items-center space-x-1">
          <Clock size={14} />
          <span>{task.deadline ? new Date(task.deadline).toLocaleDateString() : 'No deadline'}</span>
        </span>
        {(task.assignedTo?.name || 'Unassigned')}
      </div>

      {(onUpdate || onDelete || isAdmin) && (
        <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-200/50 dark:border-gray-700/50 opacity-0 group-hover:opacity-100 transition-all duration-300">
          <button
            onClick={() => onUpdate?.(task)}
            className="p-2 text-blue-600 hover:text-blue-700 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-lg transition-all flex-1 text-sm font-medium"
            title="Update status"
          >
            <Edit3 size={16} />
          </button>
          {isAdmin && (
            <button
              onClick={() => onDelete?.(task._id)}
              className="p-2 text-red-600 hover:text-red-700 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-all"
              title="Delete task"
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default TaskCard

