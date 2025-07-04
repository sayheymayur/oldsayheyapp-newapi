import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  Touchable,
  TouchableOpacity,
  View,
} from 'react-native';
import Colors from '../../Styles/Colors';
import { useNavigation } from '@react-navigation/native';
import moment from 'moment';
import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { BaseUrl } from '../../Api/Url';
import { Pressable, TextInput } from 'react-native-gesture-handler';
import PopupAlert from '../PopupAlert/PopupAlert';
const { width, height } = Dimensions.get('window');

export default Comment = props => {
  const [message, setMessage] = useState(null);
  const [reportCommentId, setReportCommentId] = useState(null);
  const navigation = useNavigation();
  const [commentData, setCommentData] = useState(props.data);
  const [commentRepliedList, setCommentRepliedList] = useState(
    props.data.postCommentListRepliedList,
  );
  const [commentLike, setCommentLike] = useState(props.data.isUserLike);
  const [commentLikeCount, setCommentLikeCount] = useState(
    props.data.likeCount,
  );
  const [showReplyCommentInput, setShowReplyCommentInput] = useState(false);
  const [reply, setReply] = useState('');
  const [showMenu, setShowMenu] = useState(false);

  const likeUnLikeComment = async id => {
    let userToken = await AsyncStorage.getItem('accessToken');
    const params = {
      postCommentId: id,
      like: commentLike ? false : true,
    };
    console.log('likeUnLikePost params ', params);
    await axios
      .post(`${BaseUrl}sayhey/likeUnLikePostComment`, params, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${userToken}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          console.log('likeUnLikeComment api response ', res.data);
          setCommentLikeCount(
            commentLike ? commentLikeCount - 1 : commentLikeCount + 1,
          );
          setCommentLike(!commentLike);
        }
      })
      .catch(err => {
        setMessage('An error occurred. Please try again later.');
        console.log('likeUnLikeComment api error ', err);
      });
  };

  const replyLikeUnLikeComment = async (id, currentLikeStatus) => {
    let userToken = await AsyncStorage.getItem('accessToken');
    const params = {
      postCommentId: id,
      like: !currentLikeStatus,
    };
    console.log('replyLikeUnLikePost params ', params);
    await axios
      .post(`${BaseUrl}sayhey/likeUnLikePostComment`, params, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${userToken}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          console.log('likeUnLikeComment api response ', res.data);
          props.onRefresh();
        }
      })
      .catch(err => {
        setMessage('An error occurred. Please try again later.');
        console.log('likeUnLikeComment api error ', err);
      });
  };

  const deleteCommentById = async id => {
    console.log('deleteCommentById id', id);
    let userToken = await AsyncStorage.getItem('accessToken');
    const params = {};
    await axios
      .post(`${BaseUrl}sayhey/deletePostComment/${id}`, params, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${userToken}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          setMessage('Comment Deleted!');
          // props.getCommentList(1);
          // props.onRefresh();
        }
      })
      .catch(err => {
        console.log('deleteCommentById api error ', err);
        setMessage('An error occurred. Please try again later.');
      });
  };

  const convertDate = chatDateTime => {
    var msDiff = moment(chatDateTime).fromNow();
    return msDiff;
  };

  const commentReport = async () => {
    setReportCommentId(null);
    setMessage('Comment reported successfully');
  };

  const closePopupMessage = () => {
    setMessage(null);
    props.onRefresh();
  };
  return (
    <View>
      {reportCommentId != null && (
        <CommentReportReasonsPopup
          onReportSuccess={() => commentReport()}
          closePopup={() => setReportCommentId(null)}
          data={props.data}
        />
      )}
      {message && (
        <PopupAlert message={message} closePopup={() => closePopupMessage()} />
      )}
      <View style={styles.container}>
        <View style={styles.headerWrapper}>
          <Image
            source={{
              uri: props.data.profilePhoto,
            }}
            style={styles.avatar}
          />
          <View style={styles.listenerDataWrapper}>
            <View
              style={{
                width: '100%',
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
              }}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginBottom: 5,
                }}>
                <Text style={styles.listenerName}>{props.data.userName}</Text>
                {props.data.isListener && (
                  <Image
                    alt="verified"
                    source={require('../../assets/verifiedIcon.png')}
                    style={{ width: 12, height: 12 }}
                  />
                )}
                {props.data?.isAIBot == 1 && (
                  <Image
                    alt="Ai Bot"
                    source={require('../../assets/ai.png')}
                    style={{ width: 12, height: 12 }}
                  />
                )}
              </View>
              <Pressable
                onPress={() =>
                  props.updateActiveCommentId(props.data.postCommentId)
                }
                style={{
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <Text style={styles.dateText}>
                  {convertDate(props.data.createdDateTime)}
                </Text>

                <Image
                  source={require('../../assets/menuDotsIcon.png')}
                  style={{
                    width: 3,
                    height: 16,
                  }}
                />
              </Pressable>
              {props.activeCommentId == props.data.postCommentId && (
                <View
                  style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    backgroundColor: 'white',
                    padding: 10,
                    borderRadius: 5,
                    elevation: 5,
                    zIndex: 1,
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 0 },
                    shadowOpacity: 0.1,
                    shadowRadius: 5,
                  }}>
                  <Pressable
                    style={{
                      padding: 5,
                      paddingTop: 0,
                      width: '100%',
                      alignItems: 'flex-end',
                    }}
                    onPress={() => props.updateActiveCommentId(null)}>
                    <Image
                      source={require('../../assets/closeIcon1.png')}
                      style={{
                        width: 10,
                        height: 10,
                      }}
                    />
                  </Pressable>
                  {props.currentUserId == props.data.userId && (
                    <Pressable
                      style={{ padding: 10, paddingTop: 0 }}
                      onPress={() =>
                        deleteCommentById(props.data.postCommentId)
                      }>
                      <Text style={{ color: 'red' }}>Delete</Text>
                    </Pressable>
                  )}
                  <Pressable
                    style={{ padding: 10 }}
                    onPress={() =>
                      setReportCommentId(props.data.postCommentId)
                    }>
                    <Text style={{ color: 'black' }}>Report Comment</Text>
                  </Pressable>
                </View>
              )}
            </View>
            <View style={{ marginBottom: 20 }}>
              <Text style={styles.commentText}>{props.data.comments}</Text>
            </View>
            <View style={{ flexDirection: 'row' }}>
              <Pressable
                onPress={() => likeUnLikeComment(props.data.postCommentId)}
                style={[styles.actionWrapper, { backgroundColor: '#FFEEEE' }]}>
                <Text style={styles.actionText}>{commentLikeCount}</Text>
                <Image
                  source={
                    commentLike
                      ? require('../../assets/likeFilledIcon.png')
                      : require('../../assets/likeOutlineIcon.png')
                  }
                  style={
                    commentLike
                      ? { width: 16, height: 16 }
                      : { width: 12, height: 12 }
                  }
                />
              </Pressable>
              <Pressable
                onPress={() => props.replyComment(props.data)}
                style={[styles.actionWrapper, { backgroundColor: '#E1F3FD' }]}>
                <Text style={styles.actionText}>
                  {commentRepliedList?.length}
                </Text>
                <Image
                  source={require('../../assets/replyIcon.png')}
                  style={{ width: 14, height: 12 }}
                />
              </Pressable>
            </View>
          </View>
        </View>

        {/* {showReplyCommentInput && (
        <View style={styles.sendCommentWrapper}>
          <View style={styles.textInputContainer}>
            <View style={styles.textInputWrapper}>
              <TextInput
                value={reply}
                placeholder="Post a reply"
                keyboardType="default"
                placeholderTextColor="#8A8A8A"
                onChangeText={text => setReply(text)}
                style={styles.textInput}
              />
            </View>
          </View>
          <TouchableOpacity
            style={styles.sendButtonWrapper}
            onPress={() => postReply()}>
            <Image
              source={require('../../assets/sendIcon.png')}
              style={{ width: 18, height: 18 }}
            />
          </TouchableOpacity>
        </View>
      )} */}

        {/* Reply to comment */}
        {commentRepliedList?.length > 0 &&
          commentRepliedList.map((item, index) => {
            return (
              <View
                key={index}
                style={[styles.headerWrapper, { marginTop: 20 }]}>
                <View style={{ width: 50 }}>
                  {/* Placeholder for reply tab space */}
                </View>
                <Image
                  source={{
                    uri: item.profilePhoto,
                  }}
                  style={styles.replyAvatar}
                />
                <View style={styles.listenerDataWrapper}>
                  <View
                    style={{
                      width: '100%',
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                    }}>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'center',
                        alignItems: 'center',
                        marginBottom: 5,
                      }}>
                      <Text style={styles.listenerName}>{item.userName}</Text>
                      {item.isListener && (
                        <Image
                          alt="verified"
                          source={require('../../assets/verifiedIcon.png')}
                          style={{ width: 12, height: 12 }}
                        />
                      )}
                      {item.isAIBot == 1 && (
                        <Image
                          alt="Ai Bot"
                          source={require('../../assets/ai.png')}
                          style={{ width: 12, height: 12 }}
                        />
                      )}
                    </View>
                    <Pressable
                      onPress={() =>
                        props.updateActiveCommentId(item.postCommentId)
                      }
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                      <Text style={styles.dateText}>
                        {convertDate(item.createdDateTime)}
                      </Text>

                      <Image
                        source={require('../../assets/menuDotsIcon.png')}
                        style={{ width: 3, height: 16 }}
                      />
                    </Pressable>
                    {props.activeCommentId == item.postCommentId && (
                      <View
                        style={{
                          position: 'absolute',
                          right: 0,
                          backgroundColor: 'white',
                          padding: 10,
                          borderRadius: 5,
                          elevation: 5,
                          zIndex: 1,
                          shadowColor: '#000',
                          shadowOffset: { width: 0, height: 0 },
                          shadowOpacity: 0.1,
                          shadowRadius: 5,
                        }}>
                        <Pressable
                          style={{
                            padding: 5,
                            paddingTop: 0,
                            width: '100%',
                            alignItems: 'flex-end',
                          }}
                          onPress={() => props.updateActiveCommentId(null)}>
                          <Image
                            source={require('../../assets/closeIcon1.png')}
                            style={{
                              width: 10,
                              height: 10,
                            }}
                          />
                        </Pressable>
                        {props.currentUserId == item.userId && (
                          <Pressable
                            style={{ padding: 10, paddingTop: 0 }}
                            onPress={() =>
                              deleteCommentById(item.postCommentId)
                            }>
                            <Text style={{ color: 'red' }}>Delete</Text>
                          </Pressable>
                        )}
                        <Pressable
                          style={{ padding: 10 }}
                          onPress={() =>
                            setReportCommentId(item.postCommentId)
                          }>
                          <Text style={{ color: 'black' }}>Report Comment</Text>
                        </Pressable>
                      </View>
                    )}
                  </View>
                  <View style={{ marginBottom: 20 }}>
                    <Text style={styles.commentText}>{item.comments}</Text>
                  </View>
                  <View style={{ flexDirection: 'row' }}>
                    <Pressable
                      onPress={() =>
                        replyLikeUnLikeComment(
                          item.postCommentId,
                          item.isUserLike,
                        )
                      }
                      style={[
                        styles.actionWrapper,
                        { backgroundColor: '#FFEEEE' },
                      ]}>
                      <Text style={styles.actionText}>{item.likeCount}</Text>
                      <Image
                        source={
                          item.isUserLike
                            ? require('../../assets/likeFilledIcon.png')
                            : require('../../assets/likeOutlineIcon.png')
                        }
                        style={
                          item.isUserLike
                            ? { width: 16, height: 16 }
                            : { width: 12, height: 12 }
                        }
                      />
                    </Pressable>
                    {/* <TouchableOpacity
                    onPress={() => props.replyComment(item)}
                    style={[
                      styles.actionWrapper,
                      { backgroundColor: '#E1F3FD' },
                    ]}>
                    <Text style={styles.actionText}>
                      {item.postCommentListRepliedList.length}
                    </Text>
                    <Image
                      source={require('../../assets/replyIcon.png')}
                      style={{ width: 14, height: 12 }}
                    />
                  </TouchableOpacity> */}
                  </View>
                </View>
              </View>
            );
          })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: width * 0.06,
    paddingBottom: width * 0.06,

    borderBottomWidth: 1,
    borderBottomColor: '#ADADAD59',
  },
  headerWrapper: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  avatar: {
    width: 40,
    height: 40,
    backgroundColor: '#DEF3F7',
    borderRadius: 20,
    marginRight: 10,
  },
  replyAvatar: {
    width: 30,
    height: 30,
    backgroundColor: '#DEF3F7',
    borderRadius: 15,
    marginRight: 10,
  },
  listenerDataWrapper: {
    marginLeft: 10,
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  listenerName: {
    marginRight: 5,
    fontSize: 16,
    fontFamily: 'Nunito-Regular',
    fontWeight: '700',
    color: Colors.black,
  },
  dateText: {
    marginRight: 5,
    fontSize: 12,
    fontWeight: '500',
    color: '#999999',
  },

  commentText: {
    fontSize: 14,
    color: Colors.black,
    fontWeight: '400',
  },
  actionWrapper: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 8,
    paddingLeft: 16,
    paddingRight: 16,
    borderRadius: 12,
    marginRight: 10,
  },
  actionText: {
    marginRight: 5,
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primaryBlue950,
  },
  buttonsWrapper: {
    display: 'flex',
    justifyContent: 'space-between',
    width: '100%',
    flexDirection: 'row',
  },
  btnText: {
    marginLeft: 10,
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primaryBlue950,
  },

  sendCommentWrapper: {
    marginTop: 10,
    marginLeft: 50,
    height: 80,
    flexDirection: 'row',

    justifyContent: 'center',
    alignItems: 'center',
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
