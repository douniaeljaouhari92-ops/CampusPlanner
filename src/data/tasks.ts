import { Task } from '../types/task';

export const initialTasks: Task[] = [
  {
    id: '1',
    title: 'Réviser JavaScript',
    description: 'Réviser les bases de JavaScript.',
    subject: 'Développement mobile',
    dueDate: '2026-12-20',
    priority: 'haute',
    status: 'à faire',
  },
  {
    id: '2',
    title: 'Préparer le TP React Native',
    description: 'Terminer les exercices du TP.',
    subject: 'Développement mobile',
    dueDate: '2026-12-22',
    priority: 'moyenne',
    status: 'à faire',
  },
  {
    id: '3',
    title: 'Réviser les réseaux',
    description: 'Revoir les protocoles réseau.',
    subject: 'Réseaux',
    dueDate: '2026-12-18',
    priority: 'haute',
    status: 'terminée',
  },
  {
    id: '4',
    title: 'Faire les exercices Python',
    description: 'Réaliser les exercices de programmation.',
    subject: 'Python',
    dueDate: '2026-12-25',
    priority: 'basse',
    status: 'terminée',
  },
  {
    id: '5',
    title: 'Préparer le rapport',
    description: 'Rédiger le rapport du TP.',
    subject: 'Développement mobile',
    dueDate: '2026-12-27',
    priority: 'moyenne',
    status: 'à faire',
  },
  {
    id: '6',
    title: 'Réviser UML',
    description: 'Revoir les diagrammes UML.',
    subject: 'Génie logiciel',
    dueDate: '2026-12-16',
    priority: 'haute',
    status: 'à faire',
  },
  {
    id: '7',
    title: 'Faire les exercices SQL',
    description: 'Pratiquer les requêtes SQL.',
    subject: 'Bases de données',
    dueDate: '2026-12-28',
    priority: 'basse',
    status: 'terminée',
  },
  {
    id: '8',
    title: 'Préparer la présentation',
    description: 'Préparer les diapositives du projet.',
    subject: 'Projet',
    dueDate: '2026-12-30',
    priority: 'moyenne',
    status: 'à faire',
  },
];

const addedTasks: Task[] = [];

export const getAllTasks = (): Task[] => {
  return [...initialTasks, ...addedTasks];
};

export const addLocalTask = (task: Task): void => {
  addedTasks.unshift(task);
};

export const updateLocalTask = (updatedTask: Task): void => {
  const index = initialTasks.findIndex(
    (task) => task.id === updatedTask.id
  );

  if (index !== -1) {
    initialTasks[index] = updatedTask;
    return;
  }

  const addedIndex = addedTasks.findIndex(
    (task) => task.id === updatedTask.id
  );

  if (addedIndex !== -1) {
    addedTasks[addedIndex] = updatedTask;
  }
};

export const deleteLocalTask = (id: string): void => {
  const initialIndex = initialTasks.findIndex(
    (task) => task.id === id
  );

  if (initialIndex !== -1) {
    initialTasks.splice(initialIndex, 1);
    return;
  }

  const addedIndex = addedTasks.findIndex(
    (task) => task.id === id
  );

  if (addedIndex !== -1) {
    addedTasks.splice(addedIndex, 1);
  }
};