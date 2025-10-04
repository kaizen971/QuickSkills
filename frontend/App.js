import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  TextInput,
  ScrollView,
  Modal,
  Alert
} from 'react-native';

const API_URL = 'https://mabouya.servegame.com/QuickSkills/';

export default function App() {
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [newLesson, setNewLesson] = useState({
    title: '',
    description: '',
    content: '',
    difficulty: 'débutant',
  });

  useEffect(() => {
    fetchLessons();
  }, []);

  const fetchLessons = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}lessons`);
      const data = await response.json();
      setLessons(data);
    } catch (error) {
      console.error('Erreur lors du chargement des leçons:', error);
      Alert.alert('Erreur', 'Impossible de charger les leçons');
    } finally {
      setLoading(false);
    }
  };

  const createLesson = async () => {
    try {
      if (!newLesson.title || !newLesson.description || !newLesson.content) {
        Alert.alert('Erreur', 'Veuillez remplir tous les champs');
        return;
      }

      const response = await fetch(`${API_URL}lessons`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newLesson),
      });

      if (response.ok) {
        Alert.alert('Succès', 'Leçon créée avec succès');
        setCreateModalVisible(false);
        setNewLesson({
          title: '',
          description: '',
          content: '',
          difficulty: 'débutant',
        });
        fetchLessons();
      } else {
        Alert.alert('Erreur', 'Impossible de créer la leçon');
      }
    } catch (error) {
      console.error('Erreur lors de la création:', error);
      Alert.alert('Erreur', 'Une erreur est survenue');
    }
  };

  const deleteLesson = async (id) => {
    try {
      const response = await fetch(`${API_URL}lessons/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        Alert.alert('Succès', 'Leçon supprimée');
        setModalVisible(false);
        fetchLessons();
      } else {
        Alert.alert('Erreur', 'Impossible de supprimer la leçon');
      }
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
      Alert.alert('Erreur', 'Une erreur est survenue');
    }
  };

  const renderLesson = ({ item }) => (
    <TouchableOpacity
      style={styles.lessonCard}
      onPress={() => {
        setSelectedLesson(item);
        setModalVisible(true);
      }}
    >
      <Text style={styles.lessonTitle}>{item.title}</Text>
      <Text style={styles.lessonDescription}>{item.description}</Text>
      <View style={styles.lessonMeta}>
        <Text style={styles.difficulty}>{item.difficulty}</Text>
        <Text style={styles.duration}>{item.duration} min</Text>
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Chargement des leçons...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>QuickSkills</Text>
        <Text style={styles.headerSubtitle}>Mini-leçons Excel VBA (5 min)</Text>
      </View>

      <FlatList
        data={lessons}
        renderItem={renderLesson}
        keyExtractor={(item) => item._id}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Aucune leçon disponible</Text>
        }
      />

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => setCreateModalVisible(true)}
      >
        <Text style={styles.addButtonText}>+ Nouvelle Leçon</Text>
      </TouchableOpacity>

      {/* Modal de détails de leçon */}
      <Modal
        animationType="slide"
        transparent={false}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <ScrollView style={styles.modalContent}>
            {selectedLesson && (
              <>
                <Text style={styles.modalTitle}>{selectedLesson.title}</Text>
                <Text style={styles.modalDescription}>{selectedLesson.description}</Text>
                <View style={styles.modalMeta}>
                  <Text style={styles.difficulty}>{selectedLesson.difficulty}</Text>
                  <Text style={styles.duration}>{selectedLesson.duration} min</Text>
                </View>
                <Text style={styles.contentLabel}>Contenu:</Text>
                <Text style={styles.modalContentText}>{selectedLesson.content}</Text>
              </>
            )}
          </ScrollView>
          <View style={styles.modalButtons}>
            <TouchableOpacity
              style={[styles.modalButton, styles.deleteButton]}
              onPress={() => {
                Alert.alert(
                  'Confirmer',
                  'Voulez-vous vraiment supprimer cette leçon?',
                  [
                    { text: 'Annuler', style: 'cancel' },
                    { text: 'Supprimer', onPress: () => deleteLesson(selectedLesson._id), style: 'destructive' }
                  ]
                );
              }}
            >
              <Text style={styles.buttonText}>Supprimer</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.modalButton, styles.closeButton]}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.buttonText}>Fermer</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Modal de création de leçon */}
      <Modal
        animationType="slide"
        transparent={false}
        visible={createModalVisible}
        onRequestClose={() => setCreateModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <ScrollView style={styles.modalContent}>
            <Text style={styles.modalTitle}>Nouvelle Leçon</Text>

            <Text style={styles.inputLabel}>Titre</Text>
            <TextInput
              style={styles.input}
              value={newLesson.title}
              onChangeText={(text) => setNewLesson({...newLesson, title: text})}
              placeholder="Titre de la leçon"
            />

            <Text style={styles.inputLabel}>Description</Text>
            <TextInput
              style={styles.input}
              value={newLesson.description}
              onChangeText={(text) => setNewLesson({...newLesson, description: text})}
              placeholder="Description courte"
            />

            <Text style={styles.inputLabel}>Contenu</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={newLesson.content}
              onChangeText={(text) => setNewLesson({...newLesson, content: text})}
              placeholder="Contenu détaillé de la leçon"
              multiline
              numberOfLines={8}
            />

            <Text style={styles.inputLabel}>Difficulté</Text>
            <View style={styles.difficultyButtons}>
              {['débutant', 'intermédiaire', 'avancé'].map((level) => (
                <TouchableOpacity
                  key={level}
                  style={[
                    styles.difficultyButton,
                    newLesson.difficulty === level && styles.difficultyButtonActive
                  ]}
                  onPress={() => setNewLesson({...newLesson, difficulty: level})}
                >
                  <Text style={[
                    styles.difficultyButtonText,
                    newLesson.difficulty === level && styles.difficultyButtonTextActive
                  ]}>
                    {level}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          <View style={styles.modalButtons}>
            <TouchableOpacity
              style={[styles.modalButton, styles.cancelButton]}
              onPress={() => {
                setCreateModalVisible(false);
                setNewLesson({
                  title: '',
                  description: '',
                  content: '',
                  difficulty: 'débutant',
                });
              }}
            >
              <Text style={styles.buttonText}>Annuler</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.modalButton, styles.createButton]}
              onPress={createLesson}
            >
              <Text style={styles.buttonText}>Créer</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#007AFF',
    padding: 20,
    paddingTop: 50,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#fff',
    marginTop: 5,
  },
  listContainer: {
    padding: 16,
  },
  lessonCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  lessonTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  lessonDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  lessonMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  difficulty: {
    fontSize: 12,
    color: '#007AFF',
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  duration: {
    fontSize: 12,
    color: '#999',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: '#999',
  },
  addButton: {
    backgroundColor: '#007AFF',
    margin: 16,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  modalContent: {
    flex: 1,
    padding: 20,
    paddingTop: 50,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },
  modalDescription: {
    fontSize: 16,
    color: '#666',
    marginBottom: 16,
  },
  modalMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  contentLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  modalContentText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 22,
  },
  modalButtons: {
    flexDirection: 'row',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
  },
  modalButton: {
    flex: 1,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 8,
  },
  closeButton: {
    backgroundColor: '#007AFF',
  },
  deleteButton: {
    backgroundColor: '#FF3B30',
  },
  createButton: {
    backgroundColor: '#34C759',
  },
  cancelButton: {
    backgroundColor: '#999',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
    marginTop: 12,
    color: '#333',
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  textArea: {
    height: 150,
    textAlignVertical: 'top',
  },
  difficultyButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  difficultyButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#007AFF',
    marginHorizontal: 4,
    alignItems: 'center',
  },
  difficultyButtonActive: {
    backgroundColor: '#007AFF',
  },
  difficultyButtonText: {
    color: '#007AFF',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  difficultyButtonTextActive: {
    color: '#fff',
  },
});
