export type TaskStatus = 'à faire' | 'terminée';
export type TaskPriority = 'basse' | 'moyenne' | 'haute';
 export interface Task {
  id: string;
  title : string;
  description: string;
   subject: string;
   dueDate: string ;
  priority: TaskPriority ;
  status: TaskStatus;
}

