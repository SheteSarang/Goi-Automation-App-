import AsyncStorage from '@react-native-async-storage/async-storage';

export interface WordEntry {
  id: string;
  japaneseWord: string;
  englishMeaning: string;
  time: string;
  isActive: boolean;
}

const STORAGE_KEY = 'japanese_words';

export const saveEntry = async (entry: WordEntry) => {
  try {
    const existingData = await AsyncStorage.getItem(STORAGE_KEY);
    const entries = existingData ? JSON.parse(existingData) : [];
    const newEntries = [...entries, entry];
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newEntries));
  } catch (error) {
    console.error('Error saving entry:', error);
  }
};

export const getAllEntries = async (): Promise<WordEntry[]> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting entries:', error);
    return [];
  }
};

export const updateEntry = async (updatedEntry: WordEntry) => {
  try {
    const entries = await getAllEntries();
    const newEntries = entries.map(entry => 
      entry.id === updatedEntry.id ? updatedEntry : entry
    );
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newEntries));
  } catch (error) {
    console.error('Error updating entry:', error);
  }
};

export const deleteEntry = async (id: string) => {
  try {
    const entries = await getAllEntries();
    const newEntries = entries.filter(entry => entry.id !== id);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newEntries));
  } catch (error) {
    console.error('Error deleting entry:', error);
  }
};
