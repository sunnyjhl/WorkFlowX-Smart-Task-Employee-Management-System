// Mock data for offline mode
export const mockUsers = [
  { _id: '1', name: 'Admin User', email: 'admin@workflowx.com', role: 'admin' },
  { _id: '2', name: 'John Doe', email: 'john@company.com', role: 'employee' },
  { _id: '3', name: 'Jane Smith', email: 'jane@company.com', role: 'employee' },
]

export const mockTasks = [
  { _id: '1', title: 'Design Landing Page', description: 'Create responsive UI', status: 'done', priority: 'high', assignedTo: '2', createdBy: '1' },
  { _id: '2', title: 'Backend API', description: 'Task CRUD endpoints', status: 'in-progress', priority: 'high', assignedTo: '3', createdBy: '1' },
  { _id: '3', title: 'Testing', description: 'Unit & integration tests', status: 'pending', priority: 'medium', assignedTo: '2', createdBy: '1' },
  { _id: '4', title: 'Documentation', description: 'API & user docs', status: 'pending', priority: 'low', assignedTo: '3', createdBy: '1' },
]

export default { mockUsers, mockTasks }

