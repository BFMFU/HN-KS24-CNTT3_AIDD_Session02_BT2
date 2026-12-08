const tasks = [
  { id: 'T1', title: 'Gửi báo cáo tuần', due: '2026-12-06', done: false },
  { id: 'T2', title: 'Họp nhóm', due: '2026-12-07', done: false },
  { id: 'T3', title: 'Duyệt giao diện', due: '2026-12-06', done: true },
];
function markDone(list, id) {
  return list.map(t => (t.id === id ? { ...t, done: true } : t));
}
function addTask(list, title, due) {
  const trimmedTitle = typeof title === 'string' ? title.trim() : '';
  if (trimmedTitle === '') {
    throw new Error('Tiêu đề phải là chuỗi khác rỗng');
  }
  if ([...trimmedTitle].length > 60) {
    throw new Error('Tiêu đề tối đa 60 ký tự');
  }

  if (due !== null) {
    const message = 'Hạn phải là null hoặc ngày có thật dạng YYYY-MM-DD';
    if (typeof due !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(due)) {
      throw new Error(message);
    }
    const date = new Date(`${due}T00:00:00Z`);
    if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== due) {
      throw new Error(message);
    }
  }

  let maxId = 0n;
  for (const { id } of list) {
    const match = typeof id === 'string' ? /^T(\d+)$/.exec(id) : null;
    if (match) {
      const number = BigInt(match[1]);
      if (number > maxId) maxId = number;
    }
  }

  const task = { id: `T${maxId + 1n}`, title: trimmedTitle, due, done: false };
  return [...list, task];
}
module.exports = { tasks, markDone, addTask };
