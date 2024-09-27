import 'react-native-gesture-handler';
import React from 'react';
import {
  SafeAreaView,
  Platform,
  Text,
  Dimensions,
  StatusBar,
  Image,
  TouchableOpacity,
  ScrollView,
  View,
  FlatList,
  Alert,
  BackHandler,
  TextInput,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import common from '../../data/common';
import styles from './style';
import { SDK } from '../../dist';
const { width, height } = Dimensions.get('window');

function connectionListener(response) {
  //  if (response.status === "CONNECTED") {
  //     Alert.alert(
  //         "CONNECTED",
  //         "Done",
  //         [
  //             { text: "OK", onPress: () => null }
  //         ],
  //         { cancelable: false }
  //     );
  // } else if (response.status === "DISCONNECTED") {
  // }
}

function messageListener(response) {
  // AsyncStorage.setItem("messageListener", response);
}

function replyMessageListener(response) {}

const initializeObj = {
  apiBaseUrl: 'https://api-preprod-sandbox.mirrorfly.com/api/v1',
  licenseKey: 'pDbpQlLkk3FV5oXxe76HZFk6J9QaMN',
  isTrialLicenseKey: true,
  callbackListeners: {
    connectionListener,
    messageListener,
    replyMessageListener,
  },
};

export default class Chat extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      accessToken: '',
      showAlert: false,
      userPhoto: '',
      senderMobileNumber: '',
      chatMessage: '',
      mobileNo: '',
      userJid: '',
      selectedUserName: '',
      selectedProfilePhoto: '',
      chatList: [],
      getMessage: 0,
    };
  }

  componentDidMount() {
    ScreenAnalytics('UserChat');

    BackHandler.addEventListener('hardwareBackPress', this.back_Button_Press);
    AsyncStorage.getItem('accessToken').then(session => {
      this.setState({
        accessToken: session,
        mobileNo: this.props.route.params.mobileNo,
        selectedUserName: this.props.route.params.selectedUserName,
        selectedProfilePhoto: this.props.route.params.selectedProfilePhoto,
      });
      this.getUserProfile(session);
    });
  }

  replyMessageListener(response) {}

  componentWillUnmount() {
    BackHandler.removeEventListener(
      'hardwareBackPress',
      this.back_Button_Press,
    );
  }

  back_Button_Press = () => {
    this.props.navigation.goBack(null);
    return true;
  };

  async callChatSDK(mobileNumber) {
    const inti = await SDK.initializeSDK(initializeObj);
    const register = await SDK.register(mobileNumber);
    let connect = await SDK.connect(
      register.data.username,
      register.data.password,
    );
    const userJid = SDK.getJid(this.state.mobileNo);
    this.setState({
      userJid: userJid.userJid,
    });
    this.messageList();
  }

  async messageList() {
    let getChatMessages = await SDK.getChatMessages(this.state.userJid);
    this.setState({
      chatList: getChatMessages.data,
      chatMessage: '',
    });

    // getChatMessages.data.forEach(item => {
    //

    // })
    // let recentChat = await SDK.getRecentChats();
    // recentChat.data.forEach(item => {

    // })
  }

  async getUserProfile(session) {
    // this.showAlert();
    axios
      .get(`${common.getURL()}sayhey/getUserProfile`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${session}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          this.setState({
            userName: res.data.data.username,
            userPhoto: res.data.data.profilePhoto,
            senderMobileNumber: res.data.data.mobileNo,
          });
          this.callChatSDK(res.data.data.mobileNo);
        }
      })
      .catch(err => {
        // setTimeout(() => { this.hideAlert(); }, 1000);
        Alert.alert(
          'Error',
          err.response.data.message,
          [{ text: 'OK', onPress: () => null }],
          { cancelable: false },
        );
      });
  }

  async sendMessage() {
    let messageRsponse = await SDK.sendTextMessage(
      this.state.userJid,
      `${this.state.chatMessage}`,
    );
    this.messageList();
  }

  renderChatList = ({ item, index }) => {
    return (
      <View
        style={[
          styles.followFollowingListColumnView,
          {
            borderTopRightRadius:
              this.state.senderMobileNumber === item.fromUserId ? 0 : 10,
            borderTopLeftRadius:
              this.state.senderMobileNumber === item.fromUserId ? 10 : 0,

            backgroundColor:
              this.state.senderMobileNumber === item.fromUserId
                ? '#2E1730'
                : 'white',
            alignSelf:
              this.state.senderMobileNumber === item.fromUserId
                ? 'flex-end'
                : 'flex-start',
          },
        ]}>
        <Text
          style={[
            styles.chatMessageText,
            {
              color:
                this.state.senderMobileNumber === item.fromUserId
                  ? 'white'
                  : '#2E1730',
            },
          ]}
          allowFontScaling={false}>
          {item.msgBody.message}
        </Text>
      </View>
    );
  };

  render() {
    const {
      showAlert,
      chatMessage,
      mobileNo,
      selectedUserName,
      selectedProfilePhoto,
      chatList,
    } = this.state;
    return (
      <SafeAreaView style={styles.safeAreaViewConainer}>
        <StatusBar backgroundColor={'#3229BF'} hidden />
        <View style={styles.headerViewContainer}>
          <TouchableOpacity
            onPress={() => {
              this.props.navigation.goBack(null);
            }}>
            <Image
              style={styles.closeImage}
              source={require('../../../assets/icons/ic_arrow_left.png')}
              resizeMode={'contain'}
            />
          </TouchableOpacity>
          <Image
            style={styles.chatUserProfilePic}
            resizeMode={'contain'}
            source={
              selectedProfilePhoto === ''
                ? require('../../../assets/icons/ic_profile_pic.png')
                : { uri: selectedProfilePhoto }
            }
          />
          <Text
            style={styles.issueTitelText}
            numberOfLines={1}
            ellipsizeMode="tail"
            allowFontScaling={false}>
            {selectedUserName}
          </Text>
        </View>
        <View style={styles.userChatCardView}>
          {/* <Text style={styles.forgotTextMainTitle} allowFontScaling={false}>{selectedUserName}</Text> */}
          {/* style={styles.userNameViewError} */}
          <ScrollView showsVerticalScrollIndicator={false}>
            <FlatList
              data={chatList.reverse()}
              // inverted
              renderItem={this.renderChatList}
              windowSize={10}
              removeClippedSubviews={true}
              maxToRenderPerBatch={10}
              updateCellsBatchingPeriod={100}
              keyExtractor={item => `${item.timestamp}`}
              ListEmptyComponent={
                <View style={styles.noRecordFound}>
                  <Image
                    style={styles.noRecordNNoIntImageView}
                    source={require('../../../assets/icons/ic_norecord_found.png')}
                    resizeMode={'contain'}
                  />
                </View>
              }
              style={{
                margin: 10,
                width: width - 20,
                flex: 1,
                // height: height - 100
              }}
              // ListHeaderComponent={filteredFollowerList.length > 0 && <Text style={{ fontFamily: 'Nunito-SemiBold', fontSize: 14, marginLeft: 20, marginTop: 15, marginBottom: 15 }}>All followers</Text>}
              showsVerticalScrollIndicator={false}
            />
          </ScrollView>
          <View style={styles.userRegisterView}>
            <TextInput
              placeholder="Type your message here..."
              inlineImagePadding={100}
              value={chatMessage}
              keyboardType="default"
              fontFamily="Nunito-Regular"
              underlineColor="transparent"
              activeUnderlineColor="#0000000"
              placeholderTextColor="#8A8A8A"
              onChangeText={text => this.setState({ chatMessage: text })}
              style={styles.userMobileRegisterTextInput}
              allowFontScaling={false}
            />
            <TouchableOpacity
              style={styles.sendMessageButton}
              onPress={() => {
                this.sendMessage();
              }}>
              <Image
                style={styles.sendMessageImage}
                source={require('../../../assets/icons/ic_sent_message.png')}
                resizeMode={'contain'}
              />
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
  }
}
