import { Task } from '../types/task';

const API_URL = 'https://jsonplaceholder.typicode.com';
 export const getTasks = async (): Promise<Task[]> => {
  const response = await fetch(`${API_URL}/todos`);

   if (!response.ok) {
    throw new Error('Erreur lors du chargement des tâches');}
   const data = await response.json() ;

   return data.slice(0, 8).map((item: any) => ({
    id: String(item.id),
     title: item.title ,
    description: 'Aucune description',
     subject : 'Général',
     dueDate: '2026-12-30',
      priority: 'moyenne',
     status : item.completed ? 'terminée' : 'à faire',
  }));
};

 export const addTask = async (task: Task): Promise<Task> => {
  const response = await fetch(`${API_URL}/todos`, {
    method: 'POST',
     headers: {
      'Content-Type': 'application/json', },
    body: JSON.stringify(task),
  });
    if (!response.ok) {
    throw new Error('Erreur lors de l’ajout de la tâche');}
  
    return await response.json();};

export const updateTask = async (
   id : string,
  task: Task 
): Promise<Task> => {
  const response = await fetch(`${API_URL}/todos/${id}`, {
    method: 'PUT',
     headers: {
      'Content-Type': 'application/json',},
    body: JSON.stringify(task),
  });
   if (!response.ok) {
    throw new Error('Erreur lors de la modification de la tâche'); }

  return await response.json(); };

 export const deleteTask = async (id: string): Promise<void> => {
  const response = await fetch(`${API_URL}/todos/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error('Erreur lors de la suppression de la tâche');}
};

