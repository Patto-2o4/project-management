function doGet(e) {
  const action = e.parameter.action;
  let data = {};
  
  try {
    if (action === "getDrive") {
      data = fetchDriveFiles();
    } else if (action === "getCalendar") {
      data = fetchCalendarEvents();
    } else if (action === "getTasks") {
      data = fetchGoogleTasks();
    } else {
      data = { status: "success", message: "Backend kết nối thành công. Hãy truyền tham số ?action=" };
    }
    return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: error.toString() })).setMimeType(ContentService.MimeType.JSON);
  }
}

function fetchDriveFiles() {
  const files = [];
  const iterator = DriveApp.getFiles();
  let count = 0;
  while (iterator.hasNext() && count < 10) {
    const file = iterator.next();
    files.push({ id: file.getId(), name: file.getName(), type: file.getMimeType(), url: file.getUrl() });
    count++;
  }
  return { status: "success", data: files };
}

function fetchCalendarEvents() {
  const events = [];
  const now = new Date();
  const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  const calEvents = CalendarApp.getDefaultCalendar().getEvents(now, nextWeek);
  for (let i = 0; i < calEvents.length; i++) {
    events.push({ title: calEvents[i].getTitle(), start: calEvents[i].getStartTime().toISOString(), end: calEvents[i].getEndTime().toISOString() });
  }
  return { status: "success", data: events };
}

function fetchGoogleTasks() {
  const taskLists = Tasks.Tasklists.list();
  if (!taskLists.items || taskLists.items.length === 0) return { status: "success", data: [] };
  const firstListId = taskLists.items[0].id;
  const googleTasks = Tasks.Tasks.list(firstListId);
  const items = (googleTasks.items || []).map(function(t) {
    return { id: t.id, title: t.title, status: t.status, notes: t.notes || "" };
  });
  return { status: "success", data: items };
}
