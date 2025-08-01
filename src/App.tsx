import React, { useEffect, useState } from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import { Provider as PaperProvider, FAB, Portal, Modal } from 'react-native-paper';
import EntryForm from './components/EntryForm';
import EntryList from './components/EntryList';
import { WordEntry, saveEntry, getAllEntries, updateEntry, deleteEntry } from './utils/storage';
import { initializeNotifications, scheduleNotification, cancelNotification } from './utils/notifications';

const App = () => {
  const [entries, setEntries] = useState<WordEntry[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingEntry, setEditingEntry] = useState<WordEntry | null>(null);

  useEffect(() => {
    const init = async () => {
      await initializeNotifications();
      await loadEntries();
    };
    init();
  }, []);

  const loadEntries = async () => {
    const loadedEntries = await getAllEntries();
    setEntries(loadedEntries);
  };

  const handleAddEntry = async (entry: Omit<WordEntry, 'id'>) => {
    const newEntry = {
      ...entry,
      id: Date.now().toString(),
    };
    await saveEntry(newEntry);
    if (newEntry.isActive) {
      scheduleNotification(
        newEntry.id,
        newEntry.japaneseWord,
        newEntry.englishMeaning,
        newEntry.time
      );
    }
    setShowAddModal(false);
    loadEntries();
  };

  const handleUpdateEntry = async (entry: Omit<WordEntry, 'id'>) => {
    if (!editingEntry) return;
    
    const updatedEntry: WordEntry = {
      ...entry,
      id: editingEntry.id
    };

    await updateEntry(updatedEntry);
    if (updatedEntry.isActive) {
      await cancelNotification(updatedEntry.id); // Cancel existing notification first
      await scheduleNotification(
        updatedEntry.id,
        updatedEntry.japaneseWord,
        updatedEntry.englishMeaning,
        updatedEntry.time
      );
    } else {
      await cancelNotification(updatedEntry.id);
    }
    setEditingEntry(null);
    await loadEntries();
  };

  const handleToggleActive = async (entry: WordEntry) => {
    await updateEntry(entry);
    if (entry.isActive) {
      scheduleNotification(
        entry.id,
        entry.japaneseWord,
        entry.englishMeaning,
        entry.time
      );
    } else {
      cancelNotification(entry.id);
    }
    loadEntries();
  };

  const handleDeleteEntry = async (id: string) => {
    await deleteEntry(id);
    cancelNotification(id);
    loadEntries();
  };

  return (
    <PaperProvider>
      <SafeAreaView style={styles.container}>
        <EntryList
          entries={entries}
          onToggleActive={handleToggleActive}
          onDelete={handleDeleteEntry}
          onEdit={setEditingEntry}
        />
        <Portal>
          <Modal
            visible={showAddModal || !!editingEntry}
            onDismiss={() => {
              setShowAddModal(false);
              setEditingEntry(null);
            }}
            contentContainerStyle={styles.modal}
            style={{ backgroundColor: 'transparent' }}
          >
            <EntryForm
              onSubmit={editingEntry ? handleUpdateEntry : handleAddEntry}
              initialValues={editingEntry || undefined}
              submitLabel={editingEntry ? 'Update Entry' : 'Add Entry'}
            />
          </Modal>
        </Portal>
        <FAB
          style={styles.fab}
          icon="plus"
          onPress={() => setShowAddModal(true)}
        />
      </SafeAreaView>
    </PaperProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 8,
  },
  modal: {
    backgroundColor: 'white',
    padding: 24,
    marginHorizontal: 24,
    marginTop: '10%',
    borderRadius: 12,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    minWidth: 320,
    maxWidth: 500,
    width: '90%',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 16,
    bottom: 16,
    elevation: 4,
  },
});

export default App;