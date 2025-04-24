import {
  Dimensions,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  SafeAreaView,
  Image,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Colors from '../../Styles/Colors';
import { useEffect, useState } from 'react';
import PostsList from '../../Components/PostsList/PostsList';
import Post from '../../Components/Post/Post';
import CommentsList from '../../Components/CommentList/CommentsList';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BaseUrl } from '../../../services/ApiUrl';
import axios from 'axios';
import { useImmer } from 'use-immer';
const { width, height } = Dimensions.get('window');

export default ViewPostScreen = ({ route }) => {
  const { postData } = route.params;
  const [loading, setLoading] = useState(true);
  const [postDetails, setPostDetails] = useState(null);
  const navigation = useNavigation();
  const [comment, setComment] = useState('');
  const [replyComment, setReplyComment] = useState(null);

  const [commentListData, setCommentListData] = useImmer([]);

  useEffect(() => {
    getPostById();
  }, []);

  const getCommentList = async () => {
    setCommentListData([]);
    let userToken = await AsyncStorage.getItem('accessToken');

    await axios
      .get(`${BaseUrl}sayhey/getPostCommentList/${postData.postId}`, {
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

  useEffect(() => {
    console.log('replyComment', replyComment);
    getPostById();
  }, [replyComment]);

  const postComment = async () => {
    if (comment.length < 1) {
      alert('Enter a valid comment');
      return;
    }
    let userToken = await AsyncStorage.getItem('accessToken');
    const params = {
      postId: postDetails.postId,
      parentPostCommentId: replyComment ? replyComment.postCommentId : 0,
      comments: comment,
      isReply: replyComment ? true : false,
    };
    // console.log('postComment params', params);
    await axios
      .post(`${BaseUrl}sayhey/savePostComment`, params, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${userToken}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          console.log(
            'postCommentNew api response',
            commentListData,
            params,
            res.data.data,
          );
          if (replyComment) {
            getCommentList();
          } else
            setCommentListData(draft => {
              draft.push(res.data.data);
            });
          setComment('');
          setReplyComment(null);
        }
      })
      .catch(error => {
        console.log('postComment api error', error);
      });
  };

  const getPostById = async () => {
    let userToken = await AsyncStorage.getItem('accessToken');

    await axios
      .get(`${BaseUrl}sayhey/getPostDetail/${postData.postId}`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${userToken}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          console.log('getPostById api response', res.data);
          setPostDetails(res.data.data);
          getCommentList();
          setLoading(false);
        }
      })
      .catch(error => {
        console.log('getPostById api error ', error);
      });
  };

  if (loading || postDetails == null)
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator
          size="large"
          color={Colors.primaryBlue950}
          style={{ margin: 30 }}
        />
      </View>
    );
  else
    return (
      <SafeAreaView style={styles.container}>
        {/* Scrollable Content */}
        <View style={styles.contentWrapper}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}>
            <View
              style={{
                marginTop: 20,
                flexDirection: 'row',
                alignItems: 'center',

                paddingLeft: width * 0.08,
              }}>
              <TouchableOpacity onPress={() => navigation.goBack()}>
                <Image
                  source={require('../../assets/goBackIcon.png')}
                  style={{ width: 16, height: 12, marginRight: 10 }}
                />
              </TouchableOpacity>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: '500',
                  color: Colors.black,
                }}>
                Post
              </Text>
            </View>
            <Post data={postDetails} />

            {commentListData?.length > 0 && (
              <CommentsList
                commentListData={commentListData}
                postId={postDetails.postId}
                replyComment={data => setReplyComment(data)}
                getCommentList={() => getCommentList()}
              />
            )}
          </ScrollView>
        </View>

        {replyComment != null && (
          <View style={styles.replyWrapper}>
            <Image
              source={require('../../assets/replyIcon.png')}
              style={{ width: 20, height: 17 }}
            />
            <View style={{ flex: 1, flexDirection: 'column', marginLeft: 10 }}>
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: '500',
                  color: Colors.black,
                }}>
                Replying To {replyComment.userName}
              </Text>
              <Text style={{ marginTop: 5 }}>{replyComment.comments}</Text>
            </View>
            <TouchableOpacity
              onPress={() => {
                setReplyComment(null);
              }}>
              <Image
                source={require('../../assets/closeIcon1.png')}
                style={{ width: 12, height: 12 }}
              />
            </TouchableOpacity>
          </View>
        )}
        <View style={styles.sendCommentWrapper}>
          <View style={styles.textInputContainer}>
            <View style={styles.textInputWrapper}>
              <TextInput
                value={comment}
                placeholder="Post a reply"
                keyboardType="default"
                placeholderTextColor="#8A8A8A"
                onChangeText={text => setComment(text)}
                style={styles.textInput}
              />
            </View>
          </View>
          <TouchableOpacity
            style={styles.sendButtonWrapper}
            onPress={() => postComment()}>
            <Image
              source={require('../../assets/sendIcon.png')}
              style={{ width: 18, height: 18 }}
            />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },

  contentWrapper: {
    flex: 1,
  },
  scrollContent: {
    paddingVertical: 0,
  },

  activeTab: {
    backgroundColor: Colors.primaryBlue400,
    paddingTop: 8,
    paddingBottom: 8,
    paddingLeft: 16,
    paddingRight: 16,
    borderRadius: 8,
    marginRight: 20,
  },
  inActiveTab: {
    paddingTop: 8,
    paddingBottom: 8,
    paddingLeft: 16,
    paddingRight: 16,
    borderRadius: 8,
    marginRight: 20,
  },
  replyWrapper: {
    flexDirection: 'row',
    backgroundColor: Colors.primaryBlue200,
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    borderTopWidth: 1,
    borderTopColor: '#ADADAD59',
    padding: width * 0.08,
  },
  sendCommentWrapper: {
    height: 80,
    flexDirection: 'row',

    justifyContent: 'center',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#ADADAD59',
    padding: width * 0.08,
  },

  textInputContainer: {
    flex: 1,
    marginRight: 20,
  },
  textInputWrapper: {
    width: '100%',
    height: width / 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center',
    alignSelf: 'center',
    borderRadius: 28,
    borderWidth: 1,
    backgroundColor: Colors.primaryBlue200,
    borderColor: Colors.inputBackground,
    marginBottom: 5,
  },
  textInput: {
    width: '100%',
    color: Colors.primaryBlue950,
    fontWeight: '600',
    top: 0,
    height: width / 8,
    flex: 1,
    borderRadius: 5,
    borderWidth: 0,
    borderColor: 'transparent',
    textAlign: 'left',
    backgroundColor: 'transparent',
    lineHeight: 22,
    fontSize: 16,
    left: 10,
    right: 10,
    marginRight: 20,
  },
  sendButtonWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    width: width / 8,
    height: width / 8,
    borderRadius: width / 8,
    backgroundColor: Colors.primaryGreen400,
  },
});
