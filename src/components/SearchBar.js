import React from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { styles } from '../styles/globalStyles';

export default function SearchBar({
  searchText,
  onChangeText,
  onSearch,
  loading,
}) {
  return (
    <View style={styles.searchContainer}>
      <TextInput
        style={styles.searchInput}
        placeholder="ค้นหาเมือง... 🔍"
        placeholderTextColor="rgba(255,255,255,0.7)"
        value={searchText}
        onChangeText={onChangeText}
        onSubmitEditing={onSearch}
        returnKeyType="search"
      />
      <TouchableOpacity
        style={styles.searchButton}
        onPress={onSearch}
        disabled={loading}
      >
        <Text style={styles.searchButtonText}>🔍</Text>
      </TouchableOpacity>
    </View>
  );
}
