/**
 * @fileOverview Chuyển đổi dữ liệu thô sang JSON.
 */
function transformTasks(rawData) {
  if (!rawData || rawData.length === 0) return [];
  const headers = rawData[0];
  return rawData.slice(1).map(row => {
    let obj = {};
    headers.forEach((h, i) => {
      obj[h] = row[i];
    });
    return obj;
  });
}
