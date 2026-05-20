/**
 * @fileOverview Cầu nối giao tiếp (API Service)
 * Tệp này đóng vai trò là "Người đưa thư" giữa giao diện Web và Google Sheets.
 */

// ĐỊA CHỈ BACKEND: Dán URL Web App bạn nhận được từ Google Apps Script vào đây.
const GAS_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbxVgXJEs7r3yRDxrKUjUcJumEq4UDtGVkViWSKHD80rqWLBUnU6uJe6yU_KxQcAQ0k/exec";

/**
 * ĐỊNH NGHĨA DỮ LIỆU (Schema)
 * Nếu bạn muốn thêm thông tin cho Task (ví dụ: ngày hết hạn), hãy thêm vào đây.
 */
export interface Task {
  id: string;              // Mã định danh duy nhất
  title: string;           // Tiêu đề công việc
  description: string;     // Mô tả chi tiết
  status: 'todo' | 'in-progress' | 'done'; // Trạng thái
  priority: 'bug' | 'feature' | 'meeting'; // Loại công việc
  updatedat: string;       // Ngày cập nhật
  author?: string;         // Người tạo (không bắt buộc)
}

export const ApiService = {
  /**
   * Lấy danh sách Task từ Google Sheet
   * @returns Mảng các Task
   */
  async getTasks(): Promise<Task[]> {
    try {
      // Gửi yêu cầu "Hãy cho tôi danh sách Task" (getTasks)
      const response = await fetch(`${GAS_WEB_APP_URL}?action=getTasks`);
      const data = await response.json();
      
      // Kiểm tra nếu dữ liệu trả về hợp lệ thì trả về, không thì trả về mảng rỗng
      return Array.isArray(data) ? data : [];
    } catch (error) {
      console.error("Lỗi khi tải Task:", error);
      return [];
    }
  },

  /**
   * Tạo một công việc mới
   * @param task Dữ liệu công việc muốn tạo
   */
  async createTask(task: Partial<Task>) {
    try {
      const response = await fetch(GAS_WEB_APP_URL, {
        method: 'POST',
        redirect: 'follow', // Quan trọng: Google Apps Script yêu cầu chuyển hướng
        body: JSON.stringify({
          action: 'createTask',
          payload: task
        })
      });
      return await response.json();
    } catch (error) {
      console.error("Lỗi khi tạo Task:", error);
      throw error;
    }
  },

  /**
   * Cập nhật trạng thái của Task (Ví dụ: Chuyển từ Đang làm sang Hoàn thành)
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
      console.error("Lỗi khi cập nhật trạng thái:", error);
      throw error;
    }
  },

  /**
   * Kiểm tra xem đường dây kết nối đến Google có thông suốt không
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