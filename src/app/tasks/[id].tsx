import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import {
    deleteLocalTask,
    getAllTasks,
    updateLocalTask,
} from '../../data/tasks';
import { Task, TaskPriority } from '../../types/task';

export default function TaskDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [task, setTask] = useState<Task | undefined>(
    () => getAllTasks().find((item) => item.id === id)
  );

  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<Task | null>(task ? { ...task } : null);

  useEffect(() => {
    const foundTask = getAllTasks().find((item) => item.id === id);
    setTask(foundTask);
    setDraft(foundTask ? { ...foundTask } : null);
  }, [id]);

  const handleSave = () => {
    if (!draft) return;

    if (
      !draft.title.trim() ||
      !draft.subject.trim() ||
      !draft.description.trim() ||
      !draft.dueDate.trim()
    ) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs.');
      return;
    }

    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    const date = new Date(`${draft.dueDate}T00:00:00`);

    if (
      !dateRegex.test(draft.dueDate) ||
      isNaN(date.getTime()) ||
      date.toISOString().slice(0, 10) !== draft.dueDate
    ) {
      Alert.alert('Erreur', 'Veuillez saisir une date valide.');
      return;
    }

    updateLocalTask(draft);
    setTask(draft);
    setIsEditing(false);

    Alert.alert('Succès', 'La tâche a été modifiée.');
  };

  const handleStatus = () => {
    if (!task) return;

    const updatedTask: Task = {
      ...task,
      status: task.status === 'terminée' ? 'à faire' : 'terminée',
    };

    updateLocalTask(updatedTask);
    setTask(updatedTask);
    setDraft({ ...updatedTask });
  };

  const handleDelete = () => {
    if (!task) return;

    Alert.alert(
      'Confirmation',
      'Voulez-vous vraiment supprimer cette tâche ?',
      [
        {
          text: 'Annuler',
          style: 'cancel',
        },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: () => {
            deleteLocalTask(task.id);
            router.back();
          },
        },
      ]
    );
  };

  if (!task || !draft) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Tâche introuvable</Text>
        <Pressable style={styles.button} onPress={() => router.back()}>
          <Text style={styles.buttonText}>Retour</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>CampusPlanner</Text>
      <Text style={styles.title}>Détail de la tâche</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Titre</Text>
        {isEditing ? (
          <TextInput
            style={styles.input}
            value={draft.title}
            onChangeText={(value) =>
              setDraft({ ...draft, title: value })
            }
          />
        ) : (
          <Text style={styles.value}>{task.title}</Text>
        )}

        <Text style={styles.label}>Description</Text>
        {isEditing ? (
          <TextInput
            style={styles.input}
            value={draft.description}
            onChangeText={(value) =>
              setDraft({ ...draft, description: value })
            }
            multiline
          />
        ) : (
          <Text style={styles.value}>{task.description}</Text>
        )}

        <Text style={styles.label}>Matière</Text>
        {isEditing ? (
          <TextInput
            style={styles.input}
            value={draft.subject}
            onChangeText={(value) =>
              setDraft({ ...draft, subject: value })
            }
          />
        ) : (
          <Text style={styles.value}>{task.subject}</Text>
        )}

        <Text style={styles.label}>Date limite (AAAA-MM-JJ)</Text>
        {isEditing ? (
          <TextInput
            style={styles.input}
            value={draft.dueDate}
            onChangeText={(value) =>
              setDraft({ ...draft, dueDate: value })
            }
          />
        ) : (
          <Text style={styles.value}>{task.dueDate}</Text>
        )}

        <Text style={styles.label}>Priorité</Text>
        {isEditing ? (
          <View style={styles.priorities}>
            {(['basse', 'moyenne', 'haute'] as TaskPriority[]).map(
              (priority) => (
                <Pressable
                  key={priority}
                  style={[
                    styles.priorityButton,
                    draft.priority === priority && styles.activeButton,
                  ]}
                  onPress={() => setDraft({ ...draft, priority })}
                >
                  <Text
                    style={
                      draft.priority === priority
                        ? styles.activeText
                        : styles.text
                    }
                  >
                    {priority}
                  </Text>
                </Pressable>
              )
            )}
          </View>
        ) : (
          <Text style={styles.value}>{task.priority}</Text>
        )}

        <Text style={styles.label}>État</Text>
        <Text style={styles.value}>{task.status}</Text>
      </View>

      {isEditing ? (
        <>
          <Pressable style={styles.button} onPress={handleSave}>
            <Text style={styles.buttonText}>Enregistrer les modifications</Text>
          </Pressable>

          <Pressable
            style={styles.cancelButton}
            onPress={() => {
              setDraft({ ...task });
              setIsEditing(false);
            }}
          >
            <Text style={styles.cancelText}>Annuler</Text>
          </Pressable>
        </>
      ) : (
        <>
          <Pressable
            style={styles.button}
            onPress={() => setIsEditing(true)}
          >
            <Text style={styles.buttonText}>Modifier</Text>
          </Pressable>

          <Pressable style={styles.button} onPress={handleStatus}>
            <Text style={styles.buttonText}>
              {task.status === 'terminée'
                ? 'Marquer comme à faire'
                : 'Marquer comme terminée'}
            </Text>
          </Pressable>

          <Pressable style={styles.deleteButton} onPress={handleDelete}>
            <Text style={styles.buttonText}>Supprimer</Text>
          </Pressable>
        </>
      )}

      <Pressable
        style={styles.cancelButton}
        onPress={() => router.back()}
      >
        <Text style={styles.cancelText}>Retour</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F4F7FC',
  },
  header: {
    backgroundColor: '#2457A7',
    color: '#fff',
    padding: 12,
    fontSize: 18,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2457A7',
    marginVertical: 20,
  },
  card: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 10,
  },
  label: {
    fontWeight: 'bold',
    color: '#2457A7',
    marginTop: 12,
    marginBottom: 5,
  },
  value: {
    color: '#333',
    fontSize: 16,
  },
  input: {
    backgroundColor: '#F4F7FC',
    padding: 10,
    borderRadius: 8,
    color: '#333',
  },
  priorities: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  priorityButton: {
    backgroundColor: '#F4F7FC',
    padding: 10,
    borderRadius: 8,
  },
  activeButton: {
    backgroundColor: '#2457A7',
  },
  text: {
    color: '#333',
  },
  activeText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#2457A7',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  cancelButton: {
    borderWidth: 1,
    borderColor: '#2457A7',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  cancelText: {
    color: '#2457A7',
    fontWeight: 'bold',
  },
  deleteButton: {
    backgroundColor: '#C62828',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
});