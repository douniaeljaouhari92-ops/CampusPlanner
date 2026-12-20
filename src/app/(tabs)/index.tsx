import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { getTaskStatistics } from '../../utils/statistics';

export default function HomeScreen() {
  const router = useRouter();

  const [statistics, setStatistics] = useState(
    getTaskStatistics()
  );

  useFocusEffect(
    useCallback(() => {
      setStatistics(getTaskStatistics());
    }, [])
  );

  const {
    totalTasks,
    completedTasks,
    pendingTasks,
    progress,
    overdueTasks,
    upcomingTasks,
  } = statistics;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>CampusPlanner</Text>
      <Text style={styles.title}>Tableau de bord</Text>
      <Text style={styles.subtitle}>
        Votre organisation universitaire
      </Text>

      <View style={styles.progressCard}>
        <Text style={styles.sectionTitle}>Progression globale</Text>
        <Text style={styles.percentage}>{progress} %</Text>

        <View style={styles.progressBackground}>
          <View
            style={[
              styles.progressBar,
              { width: `${progress}%` },
            ]}
          />
        </View>

        <Text style={styles.info}>
          {completedTasks} tâches terminées sur {totalTasks}
        </Text>
      </View>

      <View style={styles.statistics}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{totalTasks}</Text>
          <Text>Total</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{pendingTasks}</Text>
          <Text>À faire</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={[styles.statNumber, styles.red]}>
            {overdueTasks.length}
          </Text>
          <Text>En retard</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Prochaines échéances</Text>

      {upcomingTasks.map((task) => (
        <View key={task.id} style={styles.taskCard}>
          <Text style={styles.taskTitle}>{task.title}</Text>
          <Text style={styles.info}>{task.dueDate}</Text>
          <Text style={styles.priority}>{task.priority}</Text>
        </View>
      ))}

      {upcomingTasks.length === 0 && (
        <Text style={styles.info}>
          Aucune prochaine échéance.
        </Text>
      )}

      <Pressable
        style={styles.button}
        onPress={() => router.push('/(tabs)/tasks')}
      >
        <Text style={styles.buttonText}>Voir toutes les tâches</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 18,
    backgroundColor: '#F4F7FC',
  },
  header: {
    fontSize: 16,
    color: '#FFFFFF',
    backgroundColor: '#2457A7',
    padding: 12,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#2457A7',
    marginTop: 15,
  },
  subtitle: {
    color: '#555',
    marginVertical: 12,
  },
  progressCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#2457A7',
    marginBottom: 12,
  },
  percentage: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#2457A7',
  },
  progressBackground: {
    height: 9,
    backgroundColor: '#DDE3EC',
    borderRadius: 10,
    marginVertical: 10,
  },
  progressBar: {
    height: 9,
    backgroundColor: '#2457A7',
    borderRadius: 10,
  },
  info: {
    fontSize: 13,
    color: '#666',
  },
  statistics: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statCard: {
    backgroundColor: '#FFFFFF',
    width: '31%',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2457A7',
    marginBottom: 5,
  },
  red: {
    color: '#D64545',
  },
  taskCard: {
    backgroundColor: '#FFFFFF',
    padding: 13,
    borderRadius: 10,
    marginBottom: 10,
  },
  taskTitle: {
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  priority: {
    color: '#2457A7',
    fontSize: 13,
    marginTop: 5,
  },
  button: {
    backgroundColor: '#2457A7',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});