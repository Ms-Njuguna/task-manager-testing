function calculateProgress(tasks) {
  if (tasks.length === 0) {
    return 0;
  }

  const completedTasks = tasks.filter(task => task.completed).length;
  return Number(((completedTasks / tasks.length) * 100).toFixed(2));
}

module.exports = { calculateProgress };