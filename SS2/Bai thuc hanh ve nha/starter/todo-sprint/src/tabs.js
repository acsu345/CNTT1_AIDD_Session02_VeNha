/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string} ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'
 */
function renderTabs(tasks, current) {
  const c = (typeof current === 'string') ? current.trim().toLowerCase() : '';
  const totalCount = tasks.length;
  const doneCount = tasks.filter(t => t.done === true).length;
  const activeCount = totalCount - doneCount;

  const active = (c === 'active') ? 'active' : (c === 'done') ? 'done' : 'all';

  function tab(label, count, key) {
    const text = `${label} (${count})`;
    return active === key ? `[${text}]` : text;
  }

  return [
    tab('Tất cả', totalCount, 'all'),
    tab('Đang làm', activeCount, 'active'),
    tab('Đã xong', doneCount, 'done'),
  ].join(' · ');
}
module.exports = { renderTabs };
