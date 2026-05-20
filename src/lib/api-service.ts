
/**
 * @fileOverview Cầu nối giao tiếp API trung tâm.
 * Đảm bảo mọi yêu cầu đều được định tuyến đúng qua Apps Script.
 */

// QUAN TRỌNG: Thay thế URL này bằng URL Web App bạn nhận được khi 'Deploy' Apps Script.
const GAS_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbxVgXJEs7r3yRDxrKUjUcJumEq4UDtGVkViWSKHD80rqWLBUnU6uJe6yU_KxQcAQ0k/exec";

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
  /**
   * Đồng bộ hóa danh sách Task từ Sheets
   */
  async getTasks(): Promise<Task[]> {
    try {
      const response = await fetch(`${GAS_WEB_APP_URL}?action=getTasks`);
      if (!response.ok) throw new Error("Network response was not ok");
      const data = await response.json();
      return Array.isArray(data) ? data : [];
    } catch (error) {
      console.warn("Using offline mock data due to connection error.");
      return [];
    }
  },

  /**
   * Truy xuất cấu trúc thư mục thực tế từ Google Drive
   */
  async getDriveFiles(): Promise<any[]> {
    try {
      const response = await fetch(`${GAS_WEB_APP_URL}?action=getDriveFiles`);
      const data = await response.json();
      return Array.isArray(data) ? data : [];
    } catch (error) {
      console.error("Error fetching Drive files:", error);
      return [];
    }
  },

  /**
   * Cập nhật trạng thái Task (Đồng bộ 2 chiều)
   */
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
      console.error("Sync error:", error);
      throw error;
    }
  },

  /**
   * Tạo Task mới kèm thông báo
   */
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
      throw error;
    }
  },

  /**
   * Kiểm tra tình trạng Backend
   */
  async testConnection() {
    try {
      const response = await fetch(GAS_WEB_APP_URL, {
        method: 'POST',
        redirect: 'follow',
        body: JSON.stringify({ action: 'testConnection' })
      });
      return await response.json();
    } catch (error: any) {
      return { success: false, error: error.toString() };
    }
  }
};
