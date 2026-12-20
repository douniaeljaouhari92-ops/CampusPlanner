import { getAllTasks } from '@/data/tasks';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Button, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Task } from '../../types/task';

export default function TasksScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);
const [error, setError] = useState<string | null>(null);
const loadTasks = useCallback(async () => {
  setIsLoading(true);
  setError(null);

  try {
    const data = getAllTasks();
    setTasks(data);
  } catch (err) {
    setError('Erreur lors du chargement des tâches.');
  } finally {
    setIsLoading(false);
  }
}, []);
  const [statusFilter, setStatusFilter] = useState('Toutes');
  const [priorityFilter, setPriorityFilter] = useState('Toutes');

  useFocusEffect(
  useCallback(() => {
    loadTasks();
  }, [loadTasks])
);

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase().includes(search.trim().toLowerCase());

    const matchesStatus =statusFilter === 'Toutes' ||
      (statusFilter === 'À faire' && task.status === 'à faire') ||
      (statusFilter === 'Terminées' && task.status === 'terminée');

    const matchesPriority =
      priorityFilter === 'Toutes' ||task.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;});

  return (
    <View style={styles.container}>
      <Text style={styles.header}>CampusPlanner</Text>
      <Text style={styles.title}>Mes tâches</Text>
      <Text style={styles.info}>{tasks.length} tâches au total</Text>

      <Pressable
        style={styles.addButton}
        onPress={() => router.push('/task-form')}>
        <Text style={styles.addButtonText}>+ Nouvelle tâche</Text>
      </Pressable>

      <TextInput
        style={styles.search}
        placeholder="Rechercher une tâche"
        value={search}
        onChangeText={setSearch}/>

      <Text style={styles.label}>État :</Text>

      <View style={styles.filters}>
        {['Toutes', 'À faire', 'Terminées'].map((status) => (
          <Pressable
            key={status}
            style={[
              styles.filterButton,
              statusFilter === status && styles.activeButton,
            ]}
            onPress={() => setStatusFilter(status)}>
            <Text
              style={[ styles.filterText,
                statusFilter === status && styles.activeText, ]} >
              {status}
            </Text>
          </Pressable>))}
      </View>

      <Text style={styles.label}>Priorité :</Text>

      <View style={styles.filters}>
        {['Toutes', 'basse', 'moyenne', 'haute'].map((priority) => (
          <Pressable
            key={priority}
            style={[
              styles.filterButton,
              priorityFilter === priority && styles.activeButton,]}
            onPress={() => setPriorityFilter(priority)}>
            <Text
              style={[styles.filterText,
                priorityFilter === priority && styles.activeText,]} >
              {priority}
            </Text>
          </Pressable>))}
      </View>


{isLoading ? (
  <Text style={styles.empty}>Chargement des tâches...</Text>
) : error ? (
  <View>
    <Text style={styles.empty}>{error}</Text>

    <Button title="Réessayer" onPress={() => loadTasks()} />
  </View>
) : (
      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.empty}>Aucune tâche trouvée.</Text>
        }
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() => router.push(`/tasks/${item.id}`)}
          >
            <Text style={styles.taskTitle}>{item.title}</Text>
            <Text style={styles.details}>{item.subject}</Text>
            <Text style={styles.details}>Date limite : {item.dueDate}</Text>
            <Text style={styles.priority}>Priorité : {item.priority}</Text>
            <Text style={styles.status}>État : {item.status}</Text>
          </Pressable>
        )} />)}
    </View>
  );}

const styles = StyleSheet.create({
  container: {flex: 1,padding: 18,backgroundColor: '#F4F7FC'},
  header: {backgroundColor: '#2457A7',color: '#fff',padding: 12,fontSize: 18,fontWeight: 'bold'},
  title: {fontSize: 24,fontWeight: 'bold',color: '#2457A7',marginTop: 15},
  info: {color: '#666',marginVertical: 10},
  addButton: {backgroundColor: '#2457A7', padding: 12,borderRadius: 8,alignItems: 'center',marginBottom: 15},
  addButtonText: {color: '#fff',fontWeight: 'bold'},
  search: {backgroundColor: '#fff',padding: 12,borderRadius: 10,marginBottom: 12},
  label: {fontWeight: 'bold',color: '#2457A7',marginBottom: 8},
  filters: {flexDirection: 'row',flexWrap: 'wrap',gap: 8,marginBottom: 15},
  filterButton: {backgroundColor: '#fff',padding: 10,borderRadius: 8},
  activeButton: {backgroundColor: '#2457A7'},
  filterText: {color: '#333'},
  activeText: {color: '#fff',fontWeight: 'bold'},
  card: {backgroundColor: '#fff',padding: 15,borderRadius: 10,marginBottom: 12},
  taskTitle: {fontSize: 17,fontWeight: 'bold', color: '#333',marginBottom: 7},
  details: {color: '#666',marginBottom: 5},
  priority: { color: '#2457A7',marginTop: 5},
  status: {color: '#333', marginTop: 5},
  empty: { textAlign: 'center',color: '#888',marginTop: 25},
});