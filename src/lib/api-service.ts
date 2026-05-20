/**
 * @fileOverview Centralized API Service for interacting with Google Apps Script.
 */

const GAS_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbxVgXJEs7r3yRDxrKUjUcJumEq4UDtGVkViWSKHD80rqWLBUnU6uJe6yU_KxQcAQ0k/exec"; // Placeholder

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'done';
  priority: 'bug' | 'feature' | 'meeting';
  updatedat: string;
  author?: string;
}

export const ApiService = {
  async getTasks(): Promise<Task[]> {
    try {
      const response = await fetch(`${GAS_WEB_APP_URL}?action=getTasks`);
      const data = await response.json();
      return Array.isArray(data) ? data : [];
    } catch (error) {
      console.error("Error fetching tasks:", error);
      return [];
    }
  },

  async createTask(task: Partial<Task>) {
    try {
      const response = await fetch(GAS_WEB_APP_URL, {
        method: 'POST',
        redirect: 'follow',
        body: JSON.stringify({
          action: 'createTask',
          payload: task
        })
      });
      return await response.json();
    } catch (error) {
      console.error("Error creating task:", error);
      throw error;
    }
  },

  async updateTaskStatus(id: string, status: string) {
    try {
      const response = await fetch(GAS_WEB_APP_URL, {
        method: 'POST',
        redirect: 'follow',
        body: JSON.stringify({
          action: 'updateTaskStatus',
          payload: { id, status }
        })
      });
      return await response.json();
    } catch (error) {
      console.error("Error updating task status:", error);
      throw error;
    }
  },

  async testConnection() {
    try {
      const response = await fetch(GAS_WEB_APP_URL, {
        method: 'POST',
        redirect: 'follow',
        body: JSON.stringify({ action: 'testConnection' })
      });
      return await response.json();
    } catch (error) {
      return { success: false, error: error.toString() };
    }
  }
};
