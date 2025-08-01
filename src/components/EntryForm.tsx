import React, { useState } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { TextInput, Button, Portal, Modal, Text } from 'react-native-paper';
import { WordEntry } from '../utils/storage';

interface EntryFormProps {
  onSubmit: (entry: Omit<WordEntry, 'id'> | WordEntry) => void;
  initialValues?: WordEntry;
  submitLabel?: string;
}

const EntryForm: React.FC<EntryFormProps> = ({
  onSubmit,
  initialValues,
  submitLabel = 'Add Entry'
}) => {
  const [japaneseWord, setJapaneseWord] = useState(initialValues?.japaneseWord || '');
  const [englishMeaning, setEnglishMeaning] = useState(initialValues?.englishMeaning || '');
  const [time, setTime] = useState(initialValues?.time || '12:00');
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [hours, setHours] = useState(time.split(':')[0]);
  const [minutes, setMinutes] = useState(time.split(':')[1]);

  const handleTimeChange = () => {
    const newTime = `${hours.padStart(2, '0')}:${minutes.padStart(2, '0')}`;
    setTime(newTime);
    setShowTimePicker(false);
  };

  const adjustTime = (type: 'hours' | 'minutes', increment: boolean) => {
    if (type === 'hours') {
      const newHours = increment 
        ? (parseInt(hours) + 1) % 24 
        : (parseInt(hours) - 1 + 24) % 24;
      setHours(newHours.toString().padStart(2, '0'));
    } else {
      const newMinutes = increment 
        ? (parseInt(minutes) + 1) % 60 
        : (parseInt(minutes) - 1 + 60) % 60;
      setMinutes(newMinutes.toString().padStart(2, '0'));
    }
  };

  const handleSubmit = () => {
    if (japaneseWord && englishMeaning && time) {
      onSubmit({
        japaneseWord,
        englishMeaning,
        time,
        isActive: true
      });
      if (!initialValues) {
        setJapaneseWord('');
        setEnglishMeaning('');
        
      }
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        label="Japanese Word"
        value={japaneseWord}
        onChangeText={setJapaneseWord}
        style={styles.input}
        mode="outlined"
        autoCapitalize="none"
      />
      <TextInput
        label="English Meaning"
        value={englishMeaning}
        onChangeText={setEnglishMeaning}
        style={styles.input}
        mode="outlined"
      />
      <View style={styles.timeInputContainer}>
        <TextInput
          label="Hours"
          value={hours}
          onChangeText={(value) => {
            // Allow user to freely type, only pad on submit
            const numValue = parseInt(value) || 0;
            if (numValue >= 0 && numValue < 24) {
              setHours(value);
            }
          }}
          onBlur={handleTimeChange}
          style={styles.timeInput}
          mode="outlined"
          keyboardType="number-pad"
          maxLength={2}
        />
        <Text style={styles.timeSeparator}>:</Text>
        <TextInput
          label="Minutes"
          value={minutes}
          onChangeText={(value) => {
            // Allow user to freely type, only pad on submit
            const numValue = parseInt(value) || 0;
            if (numValue >= 0 && numValue < 60) {
              setMinutes(value);
            }
          }}
          onBlur={handleTimeChange}
          style={styles.timeInput}
          mode="outlined"
          keyboardType="number-pad"
          maxLength={2}
        />
      </View>
      <Button
        mode="contained"
        onPress={handleSubmit}
        style={styles.button}
      >
        {submitLabel}
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    width: '100%',
    maxWidth: 500,
    alignSelf: 'center',
  },
  input: {
    marginBottom: 16,
    backgroundColor: 'transparent',
    width: '100%',
    minWidth: 200,
    maxWidth: 400,
    alignSelf: 'center',
  },
  button: {
    marginTop: 16,
    paddingVertical: 6,
    width: '100%',
    minWidth: 200,
    maxWidth: 400,
    alignSelf: 'center',
  },
  timeInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    width: '100%',
    maxWidth: 400,
    alignSelf: 'center',
  },
  timeInput: {
    flex: 1,
    minWidth: 60,
    maxWidth: 80,
    marginHorizontal: 8,
    backgroundColor: 'transparent',
    textAlign: 'center',
  },
  timeSeparator: {
    fontSize: 24,
    fontWeight: 'bold',
    marginHorizontal: 8,
  },
});

export default EntryForm;
