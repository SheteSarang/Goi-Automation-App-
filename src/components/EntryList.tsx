import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { List, Switch, IconButton } from 'react-native-paper';
import { WordEntry } from '../utils/storage';

interface EntryListProps {
  entries: WordEntry[];
  onToggleActive: (entry: WordEntry) => void;
  onDelete: (id: string) => void;
  onEdit: (entry: WordEntry) => void;
}

const EntryList: React.FC<EntryListProps> = ({
  entries,
  onToggleActive,
  onDelete,
  onEdit,
}) => {
  return (
    <ScrollView style={styles.container}>
      {entries.map((entry) => (
        <List.Item
          key={entry.id}
          title={entry.japaneseWord}
          titleStyle={styles.title}
          description={`${entry.englishMeaning}\n${entry.time}`}
          descriptionStyle={styles.description}
          style={styles.listItem}
          right={() => (
            <View style={styles.actions}>
              <Switch
                value={entry.isActive}
                onValueChange={() =>
                  onToggleActive({
                    ...entry,
                    isActive: !entry.isActive,
                  })
                }
                color="#6200ee"
              />
              <IconButton
                icon="pencil"
                onPress={() => onEdit(entry)}
                size={20}
                style={styles.actionButton}
              />
              <IconButton
                icon="delete"
                onPress={() => onDelete(entry.id)}
                size={20}
                style={styles.actionButton}
              />
            </View>
          )}
        />
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    paddingHorizontal: 8,
    backgroundColor: '#222',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    flex: 1,
    minWidth: 100,
  },
  title: {
    fontSize: 18,
    fontWeight: '500',
    flex: 2,
    minWidth: 120,
    color: '#fff',
  },
  description: {
    fontSize: 14,
    color: '#ccc',
    flex: 2,
    minWidth: 120,
  },
  listItem: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#333',
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    borderRadius: 8,
    marginBottom: 8,
  },
  actionButton: {
    margin: 0,
    padding: 0,
    marginLeft: 8,
  },
});

export default EntryList;
