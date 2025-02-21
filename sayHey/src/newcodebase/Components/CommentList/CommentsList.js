import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Colors from '../../Styles/Colors';

import { useState } from 'react';
import Post from '../Post/Post';
import Comment from '../Comment/Comment';
const { width, height } = Dimensions.get('window');

export default CommentsList = props => {
  return (
    <View style={styles.container}>
      <View style={{ width: '100%' }}>
        <Text style={{ fontSize: 16, fontWeight: '500', color: Colors.black }}>
          Top Comments
        </Text>
      </View>
      <Comment />
      <Comment />
      <Comment />
      <Comment />
      <Comment />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'column',
    alignItems: 'center',
    borderTopWidth: 5,
    borderTopColor: '#ADADAD59',
    padding: width * 0.08,
  },
});
