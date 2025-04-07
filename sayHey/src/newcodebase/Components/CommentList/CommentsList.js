import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Colors from '../../Styles/Colors';

import { useEffect, useState } from 'react';
import Post from '../Post/Post';
import Comment from '../Comment/Comment';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { BaseUrl } from '../../../services/ApiUrl';
import { useImmer } from 'use-immer';
const { width, height } = Dimensions.get('window');

export default CommentsList = props => {
  console.log('CommentsList postId', props.postId);
  const [commentListData, setCommentListData] = useImmer([]);

  useEffect(() => {
    getCommentList();
  }, []);

  const getCommentList = async () => {
    let userToken = await AsyncStorage.getItem('accessToken');

    await axios
      .get(`${BaseUrl}sayhey/getPostCommentList/${props.postId}`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${userToken}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          console.log('comment list data', res.data);
          setCommentListData(res.data.data);
        }
      })
      .catch(err => {
        console.log('comment list api error', err);
      });
  };

  return (
    <View style={styles.container}>
      <View style={{ width: '100%' }}>
        <Text style={{ fontSize: 16, fontWeight: '500', color: Colors.black }}>
          Top Comments
        </Text>
      </View>
      {commentListData.length > 0 &&
        commentListData.map((item, index) => {
          return (
            <Comment
              replyComment={data => props.replyComment(data)}
              data={item}
            />
          );
        })}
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
