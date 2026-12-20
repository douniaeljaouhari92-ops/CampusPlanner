import { router } from 'expo-router';
import { useState } from 'react';
import {
    Alert,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import { addLocalTask } from '../../data/tasks';
import { Task, TaskPriority } from '../../types/task';

export default function TaskFormScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [subject, setSubject] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('moyenne');
  const [loading, setLoading] = useState(false);

  const handleSave = () => {
    if (!title.trim() || !subject.trim() || !dueDate.trim()) {
      Alert.alert('Erreur', 'Veuillez remplir les champs obligatoires.');
      return;
    }

    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

    if (!dateRegex.test(dueDate)) {
      Alert.alert('Erreur', 'La date doit être au format AAAA-MM-JJ.');
      return;
    }

    const [year, month, day] = dueDate.split('-').map(Number);
    const date = new Date(year, month - 1, day);

    if (
      date.getFullYear() !== year ||
      date.getMonth() !== month - 1 ||
      date.getDate() !== day
    ) {
      Alert.alert('Erreur', 'Veuillez saisir une date valide.');
      return;
    }

    const newTask: Task = {
      id: Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      subject: subject.trim(),
      dueDate,
      priority,
      status: 'à faire',
    };

    try {
      setLoading(true);
      addLocalTask(newTask);

      Alert.alert('Succès', 'La tâche a été ajoutée.');
      router.back();
    } catch (error) {
      Alert.alert('Erreur', "Impossible d'ajouter la tâche.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nouvelle tâche</Text>

      <Text style={styles.label}>Titre *</Text>
      <TextInput
        style={styles.input}
        placeholder="Titre de la tâche"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Description</Text>
      <TextInput
        style={[styles.input, styles.description]}
        placeholder="Description de la tâche"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <Text style={styles.label}>Matière *</Text>
      <TextInput
        style={styles.input}
        placeholder="Nom de la matière"
        value={subject}
        onChangeText={setSubject}
      />

      <Text style={styles.label}>Date limite (AAAA-MM-JJ) *</Text>
      <TextInput
        style={styles.input}
        placeholder="2026-12-25"
        value={dueDate}
        onChangeText={setDueDate}
      />

      <Text style={styles.label}>Priorité</Text>

      <View style={styles.priorities}>
        {(['basse', 'moyenne', 'haute'] as TaskPriority[]).map((item) => (
          <Pressable
            key={item}
            style={[
              styles.priorityButton,
              priority === item && styles.activeButton,
            ]}
            onPress={() => setPriority(item)}
          >
            <Text style={priority === item ? styles.activeText : styles.text}>
              {item}
            </Text>
          </Pressable>
        ))}
      </View>

      <Pressable
        style={styles.saveButton}
        onPress={handleSave}
        disabled={loading}
      >
        <Text style={styles.saveText}>
          {loading ? 'Enregistrement...' : 'Enregistrer'}
        </Text>
      </Pressable>

      <Pressable
        style={styles.cancelButton}
        onPress={() => router.back()}
      >
        <Text style={styles.text}>Annuler</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F4F7FC',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2457A7',
    marginBottom: 25,
  },
  label: {
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 18,
  },
  description: {
    height: 80,
    textAlignVertical: 'top',
  },
  priorities: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 25,
  },
  priorityButton: {
    backgroundColor: '#fff',
    padding: 12,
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
  saveButton: {
    backgroundColor: '#2457A7',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  cancelButton: {
    padding: 14,
    alignItems: 'center',
    marginTop: 8,
  },
});