import { useEffect, useState } from 'react';
import {
  Dimensions,
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Colors from '../../Styles/Colors';
import { BaseUrl } from '../../Api/Url';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import moment from 'moment';
const windowHeight = Dimensions.get('window').height;

export default PostMenuPopup = props => {
  const [userId, setUserId] = useState(null);
  const [active, setActive] = useState('postDetails');
  const [postReportMasterList, setPostReportMasterList] = useState([]);
  const [selectedReportOption, setSelectedReportOption] = useState(null);
  useEffect(() => {
    getPostReportMaster();
  }, []);

  const getPostReportMaster = async () => {
    let userId = await AsyncStorage.getItem('userId');

    console.log('user id', props.data, userId);
    setUserId(userId);
    let userToken = await AsyncStorage.getItem('accessToken');

    await axios
      .get(BaseUrl + 'sayhey/getPostReportMaster', {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${userToken}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          console.log('getPostReportMaster api response ', res.data);
          setPostReportMasterList(res.data.data);
        }
      })
      .catch(err => {
        console.log('getPostReportMaster api error ', err);
      });
  };

  const submitReport = async (id, description) => {
    setSelectedReportOption(id);
    let userToken = await AsyncStorage.getItem('accessToken');
    const params = {
      postId: props.data.postId,
      reportMasterId: id,
      remark: description,
      // postCommentId: this.state.selectedPostCommentId,
      // "remark": this.state.selectUserTypeReport + " " + this.state.reportRemark
    };
    await axios
      .post(`${BaseUrl}sayhey/reportPost`, params, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${userToken}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          // this.notifyMessage(res.data.message);
          // this.setState({
          //   isErrorReportRemark: false,
          //   isRepostDialog: false,
          //   showAlert: false,
          // });
          // setTimeout(() => { this.hideAlert(); }, 1000);
          console.log('reportPost api response ', res.data);
          setActive('reportPostSuccess');
        }
      })
      .catch(err => {
        console.log('reportPost api error ', err);
        // setTimeout(() => { this.hideAlert(); }, 1000);
        // Alert.alert(
        //   'Error',
        //   err.response.data.message,
        //   [{ text: 'OK', onPress: () => null }],
        //   { cancelable: false },
        // );
      });
    // }
  };

  const deletePostByPostId = async () => {
    let userToken = await AsyncStorage.getItem('accessToken');
    const params = {};
    await axios
      .post(`${BaseUrl}sayhey/deletePost/${props.data.postId}`, params, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${userToken}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          setActive('deletePostSuccess');
        }
      })
      .catch(err => {
        console.log('deletePostByPostId api error ', err);
      });
  };
  const convertDate = chatDateTime => {
    var msDiff = moment(chatDateTime).fromNow();
    return msDiff;
  };
  return (
    <Modal
      onRequestClose={() => props.closePopup()}
      animationType="slide"
      transparent={true}
      visible={true}>
      <View style={styles.popupBackground}>
        <TouchableOpacity
          onPress={() => props.closePopup()}
          style={{ flex: 1 }}>
          {/* A pressable area to close the popup */}
        </TouchableOpacity>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            {active == 'postDetails' && (
              <View style={styles.modelContent}>
                <TouchableOpacity
                  onPress={() => props.closePopup()}
                  style={{
                    width: '100%',
                    flexDirection: 'row',
                    alignItems: 'flex-start',
                    justifyContent: 'flex-start',

                    marginBottom: 20,
                  }}>
                  <Image
                    source={require('../../assets/closeIcon1.png')}
                    style={{
                      width: 15,
                      height: 15,
                    }}
                  />
                </TouchableOpacity>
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
                  {/* <Image
                    source={{
                      uri: props.data.profilePhoto,
                    }}
                    style={styles.avatar}
                  /> */}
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
                          {props.data.postAnonymously
                            ? 'Anonymous'
                            : props.data.username}
                        </Text>
                        {props.data.isListener &&
                          props.data.postAnonymously == false && (
                            <Image
                              source={require('../../assets/verifiedIcon.png')}
                              style={{ width: 12, height: 12 }}
                            />
                          )}
                      </View>
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}>
                        <Text style={styles.dateText}>
                          {convertDate(props.data.createdDateTime)}
                        </Text>
                      </View>
                    </View>
                    <View>
                      <Text style={styles.commentText}>
                        {props.data.description}
                      </Text>
                    </View>
                  </View>
                </View>

                {props.data.userId == userId && (
                  <TouchableOpacity
                    onPress={() => deletePostByPostId()}
                    style={{
                      width: '100%',
                      flexDirection: 'row',
                      justifyContent: 'flex-start',
                      alignItems: 'center',
                      marginBottom: 20,
                    }}>
                    <Image
                      source={require('../../assets/deleteIcon.png')}
                      style={{ width: 16, height: 16, marginRight: 5 }}
                    />
                    <Text style={{ color: '#B3261E' }}>
                      Delete post (cannot be undone)
                    </Text>
                  </TouchableOpacity>
                )}
                <TouchableOpacity
                  onPress={() => setActive('reportPostSelection')}
                  style={{
                    width: '100%',
                    flexDirection: 'row',
                    justifyContent: 'flex-start',
                    alignItems: 'center',
                    marginBottom: 20,
                  }}>
                  <Image
                    source={require('../../assets/reportIcon.png')}
                    style={{ width: 16, height: 16, marginRight: 5 }}
                  />
                  <Text style={{ color: '#B3261E' }}>Report</Text>
                </TouchableOpacity>
              </View>
            )}

            {active == 'deletePostSuccess' && (
              <View style={styles.modelContent}>
                <TouchableOpacity
                  onPress={() => props.closePopup()}
                  style={{
                    width: '100%',
                    flexDirection: 'row',
                    alignItems: 'flex-start',
                    justifyContent: 'flex-start',

                    marginBottom: 20,
                  }}>
                  <Image
                    source={require('../../assets/closeIcon1.png')}
                    style={{
                      width: 15,
                      height: 15,
                    }}
                  />
                </TouchableOpacity>
                <Text
                  style={{
                    fontWeight: '500',
                    fontSize: 18,
                    color: Colors.primaryBlue950,
                  }}>
                  Post Deleted!
                </Text>
              </View>
            )}

            {active == 'reportPostSelection' && (
              <View style={styles.modelContent}>
                {/* <TouchableOpacity
                  onPress={() => props.closePopup()}
                  style={{
                    width: '100%',
                    flexDirection: 'row',
                    alignItems: 'flex-start',
                    justifyContent: 'flex-start',

                    marginBottom: 20,
                  }}>
                  <Image
                    source={require('../../assets/closeIcon1.png')}
                    style={{
                      width: 15,
                      height: 15,
                    }}
                  />
                </TouchableOpacity> */}
                <Text
                  style={{
                    width: '100%',
                    color: '#B3261E',
                    textAlign: 'left',
                    fontWeight: '500',
                    fontSize: 16,
                    marginBottom: 20,
                  }}>
                  Report Post
                </Text>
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
                        <Text style={styles.listenerName}>
                          {props.data.fullname}
                        </Text>
                        <Image
                          source={require('../../assets/verifiedIcon.png')}
                          style={{ width: 12, height: 12 }}
                        />
                      </View>
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}>
                        <Text style={styles.dateText}>
                          {' '}
                          {convertDate(props.data.createdDateTime)}
                        </Text>
                      </View>
                    </View>
                    <View>
                      <Text style={styles.commentText}>
                        {props.data.description}
                      </Text>
                    </View>
                  </View>
                </View>

                {postReportMasterList.length > 0 &&
                  postReportMasterList.map((item, index) => {
                    return (
                      <View key={index} style={styles.optionWrapper}>
                        <TouchableOpacity
                          onPress={() =>
                            submitReport(item.reportMasterId, item.reportDesc)
                          }>
                          <Image
                            source={
                              selectedReportOption == item.reportMasterId
                                ? require('../../assets/radioSelectedIcon.png')
                                : require('../../assets/radioUnselectedIcon.png')
                            }
                            style={styles.optionIcon}
                          />
                        </TouchableOpacity>
                        <Text style={styles.text}>{item.reportDesc}</Text>
                      </View>
                    );
                  })}
              </View>
            )}
            {active == 'reportPostSuccess' && (
              <View style={styles.modelContent}>
                <TouchableOpacity
                  onPress={() => props.closePopup()}
                  style={{
                    width: '100%',
                    flexDirection: 'row',
                    alignItems: 'flex-start',
                    justifyContent: 'flex-start',

                    marginBottom: 20,
                  }}>
                  <Image
                    source={require('../../assets/closeIcon1.png')}
                    style={{
                      width: 15,
                      height: 15,
                    }}
                  />
                </TouchableOpacity>
                {/* <View
                  style={{
                    width: '100%',
                    height: 80,
                    backgroundColor: '#E9F8FC',
                    borderRadius: 8,
                    marginBottom: 20,
                  }}></View> */}

                <Text
                  style={{
                    fontSize: 24,
                    fontWeight: 800,
                    color: Colors.black,
                    textAlign: 'left',
                    width: '100%',
                    marginBottom: 20,
                  }}>
                  Thank you for being wonderful
                </Text>
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: 400,
                    color: Colors.black,
                    textAlign: 'left',
                    width: '100%',
                    marginBottom: 20,
                  }}>
                  People like you keep SayHey a comfortable and safe space for
                  everyone
                </Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  popupBackground: {
    height: windowHeight,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  centeredView: {
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    marginTop: 40,
  },
  modalView: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
    position: 'absolute',
    width: '100%',
    backgroundColor: 'white',
    bottom: 0,
    alignItems: 'center',
    shadowColor: 'lightgrey',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 10,
  },
  modelContent: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'flex-start',
    width: '100%',
    backgroundColor: 'white',
    padding: 25,
    paddingTop: 40,
    paddingBottom: 40,
    borderRadius: 15,
    minHeight: 200,
  },

  headerWrapper: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    borderWidth: 1,
    borderColor: '#F1F1F1',
    borderRadius: 8,
    padding: 10,
    marginBottom: 20,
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

  optionWrapper: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },
  optionIcon: {
    width: 16,
    height: 16,
    marginRight: 10,
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.black,
  },
});
