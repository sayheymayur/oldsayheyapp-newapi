import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Colors from '../../Styles/Colors';

import { useEffect, useState } from 'react';
import Comment from '../Comment/Comment';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CommentReportReasonsPopup from '../CommentReportReasonsPopup/CommentReportReasonsPopup';
const { width, height } = Dimensions.get('window');

export default CommentsList = props => {
  console.log('CommentsList postId', props.postId);
  const [activeCommentId, setActiveCommentId] = useState(null);
  const [currentUserId, setCurrentUserId] = useState(null);
  useEffect(() => {
    getUserId();
  }, []);

  const getUserId = async () => {
    let userId = await AsyncStorage.getItem('userId');
    if (userId != null) {
      setCurrentUserId(userId);
    }
  };

  return (
    <View style={styles.container}>
      <View style={{ width: '100%' }}>
        <Text style={{ fontSize: 16, fontWeight: '500', color: Colors.black }}>
          Top Comments
        </Text>
      </View>
      {props.commentListData?.length > 0 &&
        props.commentListData.map((item, index) => {
          return (
            <Comment
              currentUserId={currentUserId}
              activeCommentId={activeCommentId}
              updateActiveCommentId={id => setActiveCommentId(id)}
              replyComment={data => props.replyComment(data)}
              data={item}
              getCommentList={() => props.getCommentList()}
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
