
/**
 * Service_Ecosystem.gs
 * Tích hợp Tasks, Calendar, và Photos.
 */

const EcosystemService = {
  /**
   * Lấy danh sách các task từ Google Tasks.
   */
  getTasks() {
    try {
      // Lưu ý: Cần bật Google Tasks API trong Services của Apps Script
      const taskLists = Tasks.Tasklists.list();
      if (taskLists.items && taskLists.items.length > 0) {
        const tasks = Tasks.Tasks.list(taskLists.items[0].id);
        return tasks.items || [];
      }
      return [];
    } catch (e) {
      Logger.log("Tasks API Error: " + e.message);
      return [];
    }
  },

  /**
   * Lấy các sự kiện trong ngày từ Google Calendar.
   */
  getCalendarEvents() {
    const calendar = CalendarApp.getDefaultCalendar();
    const now = new Date();
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);
    
    const events = calendar.getEvents(now, endOfDay);
    return events.map(e => ({
      title: e.getTitle(),
      startTime: e.getStartTime().toISOString(),
      endTime: e.getEndTime().toISOString(),
      isAllDay: e.isAllDayEvent()
    }));
  }
};
