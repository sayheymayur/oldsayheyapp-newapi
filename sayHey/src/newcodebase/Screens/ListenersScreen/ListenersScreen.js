import {
  AppState,
  Dimensions,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  Touchable,
  TouchableOpacity,
  View,
} from 'react-native';
import BackgroundBlue from '../../Components/Background/BackgroundBlue';
import Colors from '../../Styles/Colors';
import GlobalStyle from '../../Styles/GlobalStyle';
import { useEffect, useState } from 'react';
import ListenerPreview from '../../Components/ListenerPreview/ListenerPreview';
import AvatarGroup from '../../Components/AvatarGroup/AvatarGroup';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BaseUrl } from '../../Api/Url';
import ListenerDetailsPopup from '../../Components/ListenerDetailsPopup/ListenerDetailsPopup';
import LrCustomButton from '../../../component/Button/LrCustomButton';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../../../../firebase';
import CallbackBanner from '../../../agora/LrCallsListScreen/CallbackBanner';
const { width, height } = Dimensions.get('window');

const ListenersScreen = () => {
  const navigation = useNavigation();
  const isFocused = useIsFocused();
  const [refreshRenderCounter, setRefreshRenderCounter] = useState(0);
  const [appStatus, setAppStatus] = useState(AppState.currentState);
  const [sessionId, setSessionId] = useState(null);
  const [listenerData, setListenerData] = useState([]);
  const [pendingSessionListenerDetails, setPendingSessionListenerDetails] =
    useState(null);
  const [listenerCallbackVisible, setListenerCallbackVisible] = useState(false);
  const [selectedListenerDetails, setSelectedListenerDetails] = useState(null);

  useEffect(() => {
    AppState.addEventListener('change', _handleAppStateChange);
  }, []);

  _handleAppStateChange = nextAppState => {
    console.log('appstatechanged', nextAppState);
    setAppStatus(nextAppState);
  };

  useEffect(() => {
    if (appStatus == 'active' && isFocused && !selectedListenerDetails)
      setRefreshRenderCounter(refreshRenderCounter + 1);
  }, [appStatus]);

  useEffect(() => {
    getListeners();
  }, [refreshRenderCounter]);

  useEffect(() => {
    if (isFocused) {
      getListeners();
    }
  }, [isFocused]);

  useEffect(() => {
    console.log('sessionId', sessionId);
    if (sessionId?.length > 0) {
      getListenerDetailsFromLocal();
    }
    if (sessionId?.length > 0) {
      const unsub = onSnapshot(doc(db, 'calls', sessionId), doc => {
        // console.log('Current data: ', doc.data());

        if (doc.data()?.callCancelledBySystem == true) {
          // cancelCallNotification(sessionId);
          setListenerCallbackVisible(false);
          alert(`Call request cancelled by system due to inactivity!`);
          setSelectedListenerDetails(null);
          setSessionId(null);
        }

        if (doc.data()?.userJoinStatus == 'NoResponseFromUser') {
          // cancelCallNotification(sessionId);
          setListenerCallbackVisible(false);
          alert(`You have missed a session. Tap to book again!`);
          setSelectedListenerDetails(null);
          setSessionId(null);
          onRefresh();
        }

        if (
          doc.data()?.listenerJoinStatus == 'waiting' &&
          doc.data()?.userJoinStatus != 'declined' &&
          doc.data()?.userJoinStatus != 'NoResponseFromUser' &&
          doc.data()?.callCancelledBySystem != true
        ) {
          setListenerCallbackVisible(true);
          setSelectedListenerDetails(null);
        } else setListenerCallbackVisible(false);

        if (doc.data()?.userJoinStatus == 'declined') {
          setListenerCallbackVisible(false);
          setSelectedListenerDetails(null);
          setSessionId(null);
          onRefresh();
        }

        if (
          doc.data()?.listenerJoinStatus == 'online' &&
          doc.data()?.callStatus != 'started' &&
          doc.data()?.callEndedByListener != true &&
          doc.data()?.callEndedByUser != true
        )
          console.log('goToActiveCallScreen!');

        if (doc.data()?.listenerJoinStatus == 'declined') {
          alert(
            `${selectedListenerDetails.fullName} is busy with another user. Try booking a session with other listeners`,
          );
          setSelectedListenerDetails(null);
          setSessionId(null);
        }
      });
    }
  }, [sessionId]);

  const getListenerDetailsFromLocal = async () => {
    let sessionLocalData = await AsyncStorage.getItem(sessionId);
    let pendingSessionDetails = JSON.parse(sessionLocalData);

    if (pendingSessionDetails && pendingSessionDetails.type == 'call')
      setPendingSessionListenerDetails(pendingSessionDetails);
  };

  const getListeners = async () => {
    let userToken = await AsyncStorage.getItem('accessToken');
    axios
      .get(BaseUrl + 'sayhey/GetActiveListenerList', {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${userToken}`,
        },
      })
      .then(async response => {
        if (response.data.success == true) {
          // console.log('listenersData', response.data.data);
          let availableListeners = response.data.data.filter(
            i => i.availStatus == 3,
          );
          setListenerData(availableListeners.reverse());

          if (response.data.message != 'success') {
            setSessionId(response.data.message);
          } else {
            setSessionId(null);
          }
        }
      })
      .catch(error => {
        console.log('getListeners api error', error);
      });
  };

  const OnClickCancelCallRequest = async cancellationType => {
    // cancelCallNotification(sessionId);
    // _setLoadingVisible(true);
    let userToken = await AsyncStorage.getItem('accessToken');
    const params = {};
    axios
      .post(
        BaseUrl +
          'sayhey/RequestListenerSessionCancel?sessionId=' +
          sessionId +
          '&cancellationType=' +
          cancellationType,
        params,
        {
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${userToken}`,
          },
        },
      )
      .then(async response => {
        if (response.data.success == true) {
          setSessionId(null);
          getListeners();
          // updateDoc(doc(db, 'calls', _sessionId), {
          //   userJoinStatus: 'declined',
          // });
          // getListeners();
          // _setLoadingVisible(false);
        }
      })
      .catch(error => {
        // _setLoadingVisible(false);
      });
  };

  const OnClickCallJoin = () => {
    console.log('OnClickCallJoin');
  };

  const onClickCallBtn = async item => {
    console.log('selected listener', item);
    setSelectedListenerDetails(item);
  };
  const onRefresh = async () => {
    getListeners();
    console.log('onrefresh called');
  };
  return (
    <ScrollView
      scrollEnabled={true}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.container}>
      <BackgroundBlue
        width={width}
        height={height}
        style={{ zIndex: -1, elevation: -1, position: 'absolute' }}
      />
      {selectedListenerDetails && (
        <ListenerDetailsPopup
          OnRefresh={() => onRefresh()}
          listenerData={selectedListenerDetails}
          closePopup={() => setSelectedListenerDetails(null)}
        />
      )}

      {listenerCallbackVisible && pendingSessionListenerDetails && (
        <CallbackBanner
          data={pendingSessionListenerDetails}
          joinCall={() => OnClickCallJoin()}
          declineCall={() => OnClickCancelCallRequest(2)}
        />
      )}

      {sessionId != null &&
        !selectedListenerDetails &&
        pendingSessionListenerDetails &&
        pendingSessionListenerDetails.type == 'call' &&
        !listenerCallbackVisible && (
          <View style={[styles.btnViewStyle, { marginTop: 20 }]}>
            <LrCustomButton
              title={'Cancel Request'}
              Onclick={() => OnClickCancelCallRequest(1)}
            />
          </View>
        )}

      {sessionId == null && (
        <View>
          <Text style={styles.headingWrapper}>
            <Text style={styles.headingText}>Connect with a real person</Text>
            <AvatarGroup
              urls={[
                'https://placehold.co/100x100/orange/orange.jpg',
                'https://placehold.co/100x100/blue/blue.jpg',
                'https://placehold.co/100x100/green/green.jpg',
              ]}
            />
          </Text>
          <Text style={styles.paragraphText}>
            Let us match you with someone who understands you perfectly, and who
            reaaallly listens.
          </Text>
          <View style={styles.btnContainer}>
            <TouchableOpacity
              onPress={() => navigation.navigate('MatchListenerScreen')}
              style={[
                GlobalStyle.halfBtn,
                {
                  width: width * 0.5,
                  minWidth: 220,
                  borderWidth: 0,
                  backgroundColor: Colors.primaryGreen400,
                },
              ]}>
              <Image
                source={require('../../assets/callIcon1.png')}
                style={{ width: 16, height: 16 }}
              />
              <Text style={styles.btnText}>Find a Friendly Voice</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
      <View>
        <Text style={[styles.paragraphText, { marginTop: 30 }]}>
          Prefer to choose? Browse our diverse community of listeners, each with
          unique stories
        </Text>
      </View>
      <View pointerEvents={sessionId ? 'none' : 'auto'}>
        {listenerData.map((item, index) => {
          return (
            <ListenerPreview
              key={index}
              listenerDetails={item}
              onClickCallBtn={listenerDetails =>
                onClickCallBtn(listenerDetails)
              }
            />
          );
        })}
      </View>
    </ScrollView>
  );
};

export default ListenersScreen;

const styles = StyleSheet.create({
  container: {
    padding: width * 0.08,
    minHeight: 1200,
    backgroundColor: 'white',
    paddingTop: Platform.OS == 'ios' ? width * 0.08 * 2 : width * 0.08,
  },
  headingWrapper: {
    flex: 1,
    flexDirection: 'row',
  },
  headingText: {
    fontFamily: 'Nunito-Regular',
    fontWeight: '800',
    color: Colors.black,
    fontSize: 32,
  },
  paragraphText: {
    fontWeight: '400',
    color: Colors.black,
    fontSize: 16,
    marginTop: 15,
    marginBottom: 15,
  },
  btnContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  btnText: {
    marginLeft: 10,
    fontSize: 16,
    fontWeight: '700',
    color: '#1A4733',
  },
});
