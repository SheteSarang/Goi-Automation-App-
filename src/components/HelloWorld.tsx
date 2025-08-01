import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const HelloWorld: React.FC = () => {
  return (
    <View style={styles.table}>
      <View style={styles.row}>
        <Text style={styles.cell}>Column 1</Text>
        <Text style={styles.cell}>Column 2</Text>
        <Text style={styles.cell}>Column 3</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.cell}>Row 2, Col 1</Text>
        <Text style={styles.cell}>Row 2, Col 2</Text>
        <Text style={styles.cell}>Row 2, Col 3</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.cell}>Row 3, Col 1</Text>
        <Text style={styles.cell}>Row 3, Col 2</Text>
        <Text style={styles.cell}>Row 3, Col 3</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  table: {
    margin: 16,
  },
  row: {
    flexDirection: 'row',
  },
  cell: {
    flex: 1,
    padding: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    textAlign: 'center',
  },
});
export default HelloWorld;