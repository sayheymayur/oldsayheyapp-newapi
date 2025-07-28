import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import Colors from '../../Styles/Colors';

const FilterButton = ({ label = 'Filters', onPress, iconSource }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <Image source={require('../../../../assets/icons/icFilter2.png')}   style={[styles.icon, { tintColor: 'black' }]}
 resizeMode="contain" />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Colors.inputBackground,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  icon: {
    width: 27,
    height: 32,
    marginRight: 2,
  },
  label: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
});

export default FilterButton;
