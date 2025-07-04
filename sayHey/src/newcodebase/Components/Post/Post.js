import {
  Dimensions,
  Image,
  Pressable,
  StyleSheet,
  Text,
  Touchable,
  TouchableOpacity,
  View,
} from 'react-native';
import Colors from '../../Styles/Colors';
import { useNavigation } from '@react-navigation/native';
import PostMenuPopup from '../PostMenuPopup/PostMenuPopup';
import { useState } from 'react';
import moment from 'moment';
import { BaseUrl } from '../../Api/Url';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
const { width, height } = Dimensions.get('window');

export default Post = props => {
  // console.log('post data', props.data);

  const navigation = useNavigation();
  const [showFullPost, setShowFullPost] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [postLike, setPostLike] = useState(props.data.postLike);
  const [postLikeCount, setPostLikeCount] = useState(props.data.likeCount);

  const likeUnLikePost = async () => {
    let userToken = await AsyncStorage.getItem('accessToken');
    const params = {
      postId: props.data.postId,
      like: postLike === true ? false : true,
    };
    console.log('likeUnLikePost params ', params);
    await axios
      .post(`${BaseUrl}sayhey/likeUnLikePost`, params, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${userToken}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          console.log('likeUnLikePost api response ', res.data);
          setPostLikeCount(postLike ? postLikeCount - 1 : postLikeCount + 1);
          setPostLike(!postLike);
        }
      })
      .catch(err => {
        console.log('likeUnLikePost api error ', err);
      });
  };

  const convertDate = chatDateTime => {
    var msDiff = moment(chatDateTime).fromNow();
    return msDiff;
  };

  const closeMenuPopup = () => {
    setShowMenu(false);
    if (props.refresh) props.refresh();
    else navigation.goBack();
  };
  return (
    <Pressable
      onPress={() =>
        navigation.navigate('ViewPostScreen', { postData: props.data })
      }
      style={styles.container}>
      {showMenu && (
        <PostMenuPopup data={props.data} closePopup={() => closeMenuPopup()} />
      )}
      <View style={styles.headerWrapper}>
        {props.data.postAnonymously ? (
          <Image
            source={{
              uri: 'https://api.sayhey.co.in/imagesupload/avatar/avatar_1565aa1cd8.png',
            }}
            style={styles.avatar}
          />
        ) : (
          <Image
            source={{
              uri: props.data.profilePhoto,
            }}
            style={styles.avatar}
          />
        )}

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
              <Text style={styles.listenerName}>
                {props.data.postAnonymously ? 'Anonymous' : props.data.user.username || props.data.user.fullName}
              </Text>
              {props.data.isListener && props.data.postAnonymously == false && (
                <Image
                  source={require('../../assets/verifiedIcon.png')}
                  style={{ width: 12, height: 12 }}
                />
              )}
            </View>
            <Pressable
              onPress={() => setShowMenu(true)}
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
                style={{ width: 3, height: 16 }}
              />
            </Pressable>
          </View>
          <View style={{ marginBottom: 15 }}>
            {props.data?.description?.length > 200 && !showFullPost ? (
              <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                <Text style={styles.commentText}>
                  {props.data.description.slice(0, 200)}
                </Text>
                <TouchableOpacity onPress={() => setShowFullPost(true)}>
                  <Text
                    style={{
                      fontSize: 14,
                      fontWeight: '600',
                      color: '#54A4C7',
                    }}>
                    ...keep reading
                  </Text>
                </TouchableOpacity>
              </View>
            ) : (
              <Text style={styles.commentText}>{props.data.description}</Text>
            )}
          </View>
          <View style={{ flexDirection: 'row' }}>
            <TouchableOpacity
              onPress={() => likeUnLikePost()}
              style={[styles.actionWrapper, { backgroundColor: '#FFEEEE' }]}>
              <Text style={styles.actionText}>{postLikeCount}</Text>
              <Image
                source={
                  postLike
                    ? require('../../assets/likeFilledIcon.png')
                    : require('../../assets/likeOutlineIcon.png')
                }
                style={
                  postLike
                    ? { width: 16, height: 16 }
                    : { width: 12, height: 12 }
                }
              />
            </TouchableOpacity>

            <View
              style={[
                styles.actionWrapper,
                {
                  backgroundColor: props.data.allowComments
                    ? '#E1F3FD'
                    : '#EDEDED',
                },
              ]}>
              {props.data.allowComments && (
                <Text style={styles.actionText}>
                  {props.data.commentCount}
                </Text>
              )}
              <Image
                source={
                  props.data.allowComments
                    ? require('../../assets/commentOutlineIcon.png')
                    : require('../../assets/disableCommentsIcon.png')
                }
                style={{ width: 12, height: 12 }}
              />
            </View>
          </View>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: width * 0.08,
    paddingBottom: 15,
    paddingTop: 15,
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
    marginRight: 10,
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
});
