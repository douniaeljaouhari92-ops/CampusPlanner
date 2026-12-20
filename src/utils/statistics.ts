import { getAllTasks } from '../data/tasks';

export const getTaskStatistics = () => {
  const tasks = getAllTasks();

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === 'terminée'
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status === 'à faire'
  ).length;

  const progress = totalTasks === 0
    ? 0
    : Number(((completedTasks / totalTasks) * 100).toFixed(1));

  const now = new Date();

  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('-');

  const overdueTasks = tasks.filter(
    (task) =>
      task.status !== 'terminée' &&
      task.dueDate < today
  );

  const upcomingTasks = tasks
    .filter(
      (task) =>
        task.status !== 'terminée' &&
        task.dueDate >= today
    )
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 2);

  return {
    totalTasks,
    completedTasks,
    pendingTasks,
    progress,
    overdueTasks,
    upcomingTasks,
  };
};