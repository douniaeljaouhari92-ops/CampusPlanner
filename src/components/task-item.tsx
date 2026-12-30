import { router } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';
import { Task } from '../types/task';

type TaskItemProps = {
  item: Task;
};

export default function TaskItem({ item }: TaskItemProps) {
  return (
    <Pressable
      style={styles.card}
      onPress={() => router.push(`/tasks/${item.id}`)} >
      <Text style={styles.taskTitle}>{item.title}</Text>

      <Text style={styles.details}>{item.subject}</Text>

      <Text style={styles.details}> Date limite : {item.dueDate}</Text>

       <Text style={styles.priority}>Priorité : {item.priority}</Text>

      <Text style={styles.status}> État : {item.status} </Text>
     </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', padding: 15,borderRadius: 10, marginBottom: 12},
  taskTitle : {fontSize: 17, fontWeight: 'bold',color: '#333', marginBottom: 7},
  details : { color: '#666',marginBottom: 5 },
   priority: { color: '#2457A7', marginTop: 5},
  status: {color: '#333',marginTop: 5},
});