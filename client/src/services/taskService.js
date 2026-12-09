import api from './api';

export const taskService = {
  async getTasks(params = {}) {
    const { data } = await api.get('/tasks', { params });
    return data.data;
  },

  async createTask(payload) {
    const { data } = await api.post('/tasks', payload);
    return data.data.task;
  },

  async updateTask(id, payload) {
    const { data } = await api.put(`/tasks/${id}`, payload);
    return data.data.task;
  },

  async updateTaskStatus(id, status) {
    const { data } = await api.patch(`/tasks/${id}/status`, { status });
    return data.data.task;
  },

  async deleteTask(id) {
    const { data } = await api.delete(`/tasks/${id}`);
    return data;
  },

  async seedDemoTasks() {
    const { data } = await api.post('/tasks/seed-demo');
    return data.data.tasks;
  },
};
