import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Colors from '../../Styles/Colors';

import { useState } from 'react';
import Post from '../Post/Post';

export default PostsList = props => {
  return (
    <View style={styles.container}>
      <Post />
      <Post />
      <Post />
      <Post />
      <Post />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'column',
    alignItems: 'center',
  },
});
