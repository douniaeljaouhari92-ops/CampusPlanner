import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { getAllTasks } from '../../data/tasks';
import { Task } from '../../types/task';

export default function DeadlinesScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useFocusEffect(
    useCallback(() => {
      setTasks(getAllTasks());
    }, [])
  );

  const today = new Date();
  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0'),
  ].join('-');

  const sortedTasks = [...tasks].sort((a, b) =>
    a.dueDate.localeCompare(b.dueDate)
  );

  const renderItem = ({ item }: { item: Task }) => {
    const isOverdue =
      item.status !== 'terminée' && item.dueDate < todayString;

    return (
      <View style={styles.card}>
        <Text style={styles.title}>{item.title}</Text>

        <Text style={styles.date}>
          Date limite : {item.dueDate}
        </Text>

        <Text style={styles.status}>
          État : {item.status}
        </Text>

        {isOverdue && (
          <Text style={styles.overdue}>
            En retard
          </Text>
        )}

        {item.status === 'terminée' && (
          <Text style={styles.completed}>
            Terminée
          </Text>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Échéances</Text>

      <Text style={styles.subtitle}>
        Liste des tâches par date limite
      </Text>

      <FlatList
        data={sortedTasks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Aucune échéance disponible.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 20,
  },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2456A6',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E0E5ED',
  },
  title: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 8,
  },
  date: {
    fontSize: 14,
    color: '#555',
    marginBottom: 5,
  },
  status: {
    fontSize: 14,
    color: '#555',
  },
  overdue: {
    color: '#D32F2F',
    fontWeight: 'bold',
    marginTop: 8,
  },
  completed: {
    color: '#2E7D32',
    fontWeight: 'bold',
    marginTop: 8,
  },
  empty: {
    textAlign: 'center',
    color: '#777',
    marginTop: 30,
  },
});