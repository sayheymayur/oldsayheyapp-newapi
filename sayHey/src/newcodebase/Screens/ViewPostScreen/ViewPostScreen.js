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
  FlatList,
  RefreshControl,
  KeyboardAvoidingView,
  Keyboard,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Colors from '../../Styles/Colors';
import { useEffect, useState } from 'react';
import PostsList from '../../Components/PostsList/PostsList';
import Post from '../../Components/Post/Post';
import CommentsList from '../../Components/CommentList/CommentsList';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BaseUrl } from '../../Api/Url';
import axios from 'axios';
import { useImmer } from 'use-immer';
import Comment from '../../Components/Comment/Comment';
import GlobalStyle from '../../Styles/GlobalStyle';
import PopupAlert from '../../Components/PopupAlert/PopupAlert';
const { width, height } = Dimensions.get('window');

export default ViewPostScreen = ({ route }) => {
  const { postData } = route.params;
  const [loading, setLoading] = useState(true);
  const [postDetails, setPostDetails] = useState(null);
  const navigation = useNavigation();
  const [comment, setComment] = useImmer('');
  const [commentError, setCommentError] = useState(false);
  const [message, setMessage] = useState(null);
  const [replyComment, setReplyComment] = useState(null);
  const [currentUserId, setCurrentUserId] = useState(null);
  const [commentListData, setCommentListData] = useImmer([]);
  const [activeCommentId, setActiveCommentId] = useState(null);
  const [pageIndex, setPageIndex] = useImmer(1);
  const [refreshing, setRefreshing] = useImmer(false);
  const [sendCommentLoading, setSendCommentLoading] = useState(false);
  const [
    onEndReachedCalledDuringMomentum,
    setOnEndReachedCalledDuringMomentum,
  ] = useImmer(false);

  useEffect(() => {
    getPostById();
  }, []);

  useEffect(() => {
    if (pageIndex > 1) {
      getCommentList(pageIndex);
    }
  }, [pageIndex]);

  useEffect(() => {
    if (comment.length > 0) {
      setCommentError(false);
    }
  }, [comment]);

  const getCommentList = async index => {
    let userToken = await AsyncStorage.getItem('accessToken');
    const BaseUrl = "https://paapi.sayhey.co.in/api/"
    await axios
      .get(
        `${BaseUrl}community/comments/${postData.postId}`,
        {
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${userToken}`,
          },
        },
      )
      .then(res => {
        if (res.data.success !== true) {
          console.log('comment list data', res.data.length);
          const newData = res.data;
          setCommentListData(draft => {
            draft.push(...newData);
          });
        }
      })
      .catch(err => {
        console.log('comment list api error', err);
      });
  };

  // useEffect(() => {
  //   console.log('replyComment', replyComment);
  //   getPostById();
  // }, [replyComment]);

  const postComment = async () => {
    setSendCommentLoading(true);
    if (comment.length < 1) {
      setCommentError(true);
      setSendCommentLoading(false);
      return;
    }

    let commentToPost = comment;
    setComment(draft => {
      draft = '';
      return draft;
    });
    Keyboard.dismiss();
    let userToken = await AsyncStorage.getItem('accessToken');
    const params = {
      postId: postDetails.postId,
      parentPostCommentId: replyComment ? replyComment.postCommentId : 0,
      comments: commentToPost,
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
            onRefresh();
          } else
            setCommentListData(draft => {
              draft.push(res.data.data);
            });
          setReplyComment(null);
          setComment(draft => {
            draft = '';
            return draft;
          });
        }
      })
      .catch(error => {
        console.log('postComment api error', error);
        setMessage('Server error in posting comment. Please try again later.');
      });
    setSendCommentLoading(false);
  };

  const getPostById = async () => {
    let userToken = await AsyncStorage.getItem('accessToken');
    let userId = await AsyncStorage.getItem('userId');
    if (userId != null) {
      setCurrentUserId(userId);
    }
    const BaseUrl = "https://paapi.sayhey.co.in/api/"

    await axios
      .get(`${BaseUrl}community/posts/post/${postData.postId}`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${userToken}`,
        },
      })
      .then(res => {
        if (res.data.success !== true) {
          console.log('getPostById api response', res.data);
          setPostDetails(res.data);
          setLoading(false);

          getCommentList(1);
          setLoading(false);
        }
      })
      .catch(error => {
        console.log('getPostById api error ', error);
      });
  };

  const onRefresh = async () => {
    setRefreshing(true);
    setCommentListData([]); // Clear the current list
    setPageIndex(1); // Reset to the first page
    getCommentList(1);
    setRefreshing(false);
  };

  const handleMore = async () => {
    if (!onEndReachedCalledDuringMomentum) {
      setOnEndReachedCalledDuringMomentum(true); // Set the flag to true
      setPageIndex(draft => draft + 1);
    }
  };

  const renderCommentView = ({ item, index }) => {
    // console.log('renderCommentView', item);
    return (
      <Comment
        currentUserId={currentUserId}
        activeCommentId={activeCommentId}
        updateActiveCommentId={id => setActiveCommentId(id)}
        replyComment={data => setReplyComment(data)}
        data={item}
        getCommentList={() => getCommentList(pageIndex)}
        onRefresh={() => onRefresh()}
      />
    );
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

        <View
          style={{
            marginTop: 20,
            flexDirection: 'row',
            alignItems: 'center',

            paddingLeft: width * 0.08,
          }}>
          {message && (
            <PopupAlert message={message} closePopup={() => setMessage(null)} />
          )}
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
        {postDetails.allowComments && (
          <View style={styles.scrollContent}>
            <View style={styles.commentContainer}>
              <View style={{ width: '100%' }}>
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: '500',
                    color: Colors.black,
                    textAlign: 'center',
                    padding: 15,
                  }}>
                  Top Comments
                </Text>
              </View>

              {/* {commentListData?.length > 0 &&
              commentListData.map((item, index) => {
                return (
                  <Comment
                    currentUserId={currentUserId}
                    activeCommentId={activeCommentId}
                    updateActiveCommentId={id => setActiveCommentId(id)}
                    replyComment={data => setReplyComment(data)}
                    data={item}
                    getCommentList={() => getCommentList()}
                  />
                );
              })} */}

              {commentListData?.length > 0 && (
                <FlatList
                  showsVerticalScrollIndicator={false}
                  data={commentListData}
                  renderItem={({ item, index }) =>
                    renderCommentView({ item, index })
                  }
                  keyExtractor={(item, index) => index.toString()} // Use a unique key for each item
                  onEndReached={handleMore} // Load more data when the end is reached
                  onEndReachedThreshold={0.8} // Trigger `handleMore` when 50% of the list is scrolled
                  onMomentumScrollBegin={() =>
                    setOnEndReachedCalledDuringMomentum(false)
                  } // Reset the flag
                  refreshControl={
                    <RefreshControl
                      refreshing={refreshing}
                      onRefresh={onRefresh}
                    />
                  }
                  // ListFooterComponent={
                  //   refreshing ? <ActivityIndicator size="small" color="#0000ff" /> : null
                  // }
                />
              )}
            </View>

            {/* {commentListData?.length > 0 && (
              <CommentsList
                commentListData={commentListData}
                postId={postDetails.postId}
                replyComment={data => setReplyComment(data)}
                getCommentList={() => getCommentList()}
              />
            )} */}
          </View>
        )}
        <KeyboardAvoidingView
          keyboardVerticalOffset={0}
          behavior={Platform.OS == 'ios' ? 'position' : 'none'}>
          {replyComment != null && postDetails.allowComments && (
            <View style={styles.replyWrapper}>
              <Image
                source={require('../../assets/replyIcon.png')}
                style={{ width: 20, height: 17 }}
              />
              <View
                style={{ flex: 1, flexDirection: 'column', marginLeft: 10 }}>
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
          {postDetails.allowComments && (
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
              {sendCommentLoading ? (
                <View style={styles.sendButtonWrapper}>
                  <ActivityIndicator
                    color={Colors.primaryBlue950}
                    size="small"
                  />
                </View>
              ) : (
                <TouchableOpacity
                  style={styles.sendButtonWrapper}
                  onPress={() => postComment()}>
                  <Image
                    source={require('../../assets/sendIcon.png')}
                    style={{ width: 18, height: 18 }}
                  />
                </TouchableOpacity>
              )}
            </View>
          )}

          {commentError && (
            <View
              style={{
                paddingLeft: width * 0.08,
                paddingBottom: width * 0.08,
              }}>
              <Text style={GlobalStyle.ErrorText}>Enter valid comment</Text>
            </View>
          )}
        </KeyboardAvoidingView>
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
    flex: 1,
  },

  commentContainer: {
    width: '100%',
    flexDirection: 'column',
    alignItems: 'center',
    borderTopWidth: 5,
    borderTopColor: '#ADADAD59',
    padding: width * 0.08,
    paddingTop: 0,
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
    backgroundColor: 'white',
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
