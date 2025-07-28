import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import Colors from '../../Styles/Colors';

const SearchBar = ({ value, onChange, placeholder = 'Search...' }) => {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor="#999"
        autoCapitalize="none"
        autoCorrect={false}
        clearButtonMode="while-editing"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.inputBackground,
    borderRadius: 12,
    paddingHorizontal: 6,
    paddingVertical: 2,
    width: '100%'
  },
  input: {
    fontSize: 14,
    color: '#333',
  },
});

export default SearchBar;
