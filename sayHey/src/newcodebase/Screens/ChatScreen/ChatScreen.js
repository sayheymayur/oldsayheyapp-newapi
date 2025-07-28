import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons'; // or Ionicons/Feather etc.
import Colors from '../../Styles/Colors';
import { FlatList, TextInput } from 'react-native-gesture-handler';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { sendWSMessage, subscribeWs } from '../../Utils/ws';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ChatScreen = ({ route, props }) => {
const endCall = route.params?.data;
  const [timeLeft, setTimeLeft] = useState(0); // Time in seconds
  const [chatLog, setChatLog] = useState([]);
  const [msgInput, setMsgInput] = useState('');

  const isFocused = useIsFocused();

  const intervalRef = useRef(null);
  const refreshTimerRef = useRef(null);
  const navigation = useNavigation();
  const goBack = () => {
        navigation.goBack();
        setSessionStarted(false);
    }
  const [sessionStarted, setSessionStarted] = useState(false);
  const [chatId, setChatId] = useState(null);

  const [sessionEnded, setSessionEnded] = useState(false);
  const [sessionData, setSessionData] = useState(route.params?.sessionData || route.params?.data);

const [refreshUI, setRefreshUI] = useState(false);

useEffect(() => {
  if (isFocused) {
    setRefreshUI(prev => !prev); // Flip to trigger re-render
    console.log('Screen focused again – forcing UI re-render');
  }
}, [isFocused]);
useEffect(() => {
  console.log('1');
  if (sessionData?.start_date_time && isFocused && !sessionStarted) {
    setSessionStarted(true);
    console.log('2');
  }
}, [isFocused, sessionData, sessionStarted]);

console.log(`sessionDataaa: ${sessionData.start_date_time} | ${sessionStarted}`); //sessionData.start_date_time && !sessionStarted)
//console.log('session', sessionData);

  // Simulate backend fetch
  const fetchTimeFromBackend = async () => {
    // Replace with real API call
//  if (sessionStarted) return;
const requestDateTime = sessionStarted ? sessionData.start_date_time : sessionData.request_date_time;
const now = new Date();
const started = new Date(requestDateTime);
const diffInSeconds = Math.floor((now - started) / 1000);
const limit = sessionStarted ? 300 : 120;
console.log('FETCH TIME FROM BACKEND CALLED');
console.log(`sessionData in FECTH`, sessionData.start_date_time);
console.log(diffInSeconds)
if (diffInSeconds > limit) {
    console.log('Cancelling session:', diffInSeconds);
    autoCancelSession();
}
else {
    setTimeLeft(limit - diffInSeconds);
}
  };


  const autoCancelSession = () => {
    console.log(`cancelling session: ${sessionData.session_id}`)
   // sendWSMessage(`>chat\n/cancelsession ${sessionData.session_id}`);
   AsyncStorage.setItem('wssessiondata', 'null')
    goBack();
  }

  useEffect(() => {
    // Decrement every second
    intervalRef.current = setInterval(() => {
     fetchTimeFromBackend(); // initial fetch

      setTimeLeft(prev => Math.max(prev - 1, 0)); // don't go below 0
      if (timeLeft < 0) {
    console.log('Cancelling session:', diffInSeconds);
    autoCancelSession();
}
    }, 1000);


    // Re-fetch from backend every 30 seconds
    refreshTimerRef.current = setInterval(() => {
      fetchTimeFromBackend();
    }, 30000);
   subscribeWs('chatsession', 'chatscreen', (message) => {
    const protocol = message.split('|')[2];
    const args = message.replace(`|chatsession|${protocol}|`,'').split('|')
    console.log(`INCOMING DATA: \n`, args);
    switch (protocol) {
      case 'error': {
        console.log(`[WS CALLSESSION ERROR]: ${args[0]}`)
      }
      break;
      case 'sessionstart': {
        console.log('New session request');
        console.log(args.join('|'));
        const data = JSON.parse(args.join('|'));
       // setSessionStarted(true);
        setChatId(data.chatId);
        setSessionData(data);
        sendWSMessage(`>chat\n/openchat ${data.to_user_id_fk}`)
      }
      break;
      case 'requestcancel': {
        const data = JSON.parse(args.join('|'));
        console.log('Session request cancelled by user');
        console.log(args.join('|'));
        _setPendingRequestList([]);
        setConfirming(false);
        setSessionId(null);
        if (data.remark.includes('user')) {
                  Toast.show({
                    type: 'info',
                    text1: 'You cancelled the request',
                  });
        }
          getListeners(1);
          navigation.reset({
            index: 0,
            routes: [{ name: 'BottomNavigation' }],
          });
      }
      break;
      case 'timerupdate': {
        const secondsLeft = Number(args[0]);
        console.log('TIME LEFTT 119');
        setTimeLeft(secondsLeft);
        console.log(sessionData);
        console.log(typeof sessionData.session_id);
      } 
      break;
      case 'c': {
        const timestamp = Number(args[0]);
        const msg = JSON.parse(args[1]);
        console.log('CHAT MESSAGE RECEIVED');
        console.log(msg);
        let who = (Number(msg.sender_user_id) === Number(sessionData.toUser.userId)) ? 'you' : 'me';
       let chatlogs = [...chatLog];
    chatlogs.push([who, Date.now(), msg.message_text]);
    setChatLog(chatlogs);
      } 
      break;
      case 'sessionend': {
        const data = JSON.parse(args.join('|'));
        console.log('Session end');
        console.log(args.join('|'));
        setSessionEnded(true);
        // setSessionData(data);

        console.log('\n\n\n ENDED \n\n\n');
        // redirectToChat(data);
      }
      break;
 default: {
        console.log(`[WS CHATSESSION 2] Invalid protocol received: ${protocol}`)
      }
    }
    })
    // Cleanup intervals
    return () => {
      clearInterval(intervalRef.current);
      clearInterval(refreshTimerRef.current);
    };


  }, []);

  // Optional: format to MM:SS
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
      .toString()
      .padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };

  const getRemainingTime = () => {
  const requestDateTime = sessionStarted
    ? sessionData.start_date_time
    : sessionData.request_date_time;

  const now = new Date();
  const started = new Date(requestDateTime);
  const diffInSeconds = Math.max(Math.floor((now - started) / 1000) + 5, 0);
  const limit = sessionStarted ? 300 : 120;
  const remaining = Math.max(limit - diffInSeconds, 0);

  return formatTime(remaining); // Use your existing formatTime()
};

  const handleSend = (from) => {
    sendWSMessage(`>chat\n/sendmsg ${chatId},${msgInput}`);
    let chatlogs = [...chatLog];
   // chatlogs.push([from, Date.now(), msgInput]);
   // setChatLog(chatlogs);
  }
  const renderChatMessage = ({ item }) => {
    console.log(item);
    const isIncoming = item[0] !== 'me';
    return (
      <View style={isIncoming ? styles.incomingBubble : styles.outgoingBubble}>
        <Text style={isIncoming ? styles.incomingText : styles.outgoingText}>
          {`${item[2]}`}
        </Text>
      </View>
    );
  };


const Timer = () => {
  return (
    <View>
      <Text style={{color: Colors.black, fontSize: 13, fontWeight: 700}}>{getRemainingTime()}</Text>
    </View>
  );
}

console.log(`SESSION TYPE CHECK: ${sessionStarted} | ${typeof sessionStarted}`);
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
  <View style={styles.header}>
  {/* Left - Back Button */}
  <TouchableOpacity onPress={goBack} style={styles.sideButton}>
            <Image style={{width:15, height: 15, padding: 2, fontWeight: 700}} source={require('../../../../assets/icons/ic_arrow_left.png')} tintColor={Colors.primaryBlue600} />
  </TouchableOpacity>

  {/* Center - Avatar + Name + Status */}
  <View style={styles.headerCenter}>
    <Image
      source={{ uri: sessionData.toUser.profileImage }}
      style={styles.avatar}
    />
    <View style={styles.userInfo}>
      <Text style={styles.name}>{sessionData.toUser.fullName || sessionData.toUser.fullName }</Text>
      { sessionStarted ?
        <Text style={styles.status}>Online just now</Text> :
        <Text style={[styles.status, { color: 'blue'}]}>Waiting to join</Text> 
      }
    </View>
  </View>

  {/* Right - Call Button */}
  <TouchableOpacity style={styles.sideButton}>
        <Image
      source={require('../../../../assets/icons/icExpiring.png')}
      style={styles.expireIcon}
    />
       <Timer/>
 </TouchableOpacity>
</View>


      {/* Messages */}

      <View style={styles.chatArea}>
    <FlatList
      data={chatLog}
      keyExtractor={(item) => item[1]}
      renderItem={renderChatMessage}
      contentContainerStyle={{ padding: 16 }}
    />
    <View>
      <Text>
        Session Started:
        {sessionStarted}
      </Text>
    </View>
  { sessionStarted === false && (
  <View style={[styles.systemMessageWrapper, { margin: 'auto', position: 'absolute', top: 360 }]}>
    <Text style={[styles.systemMessageText, { fontSize: 18, padding: 2, fontWeight: '400' }]}>
      Waiting for listener to join. {'\n'} Please wait..
    </Text>
  </View>
)}
        {/* Voice Message */}
        <View style={styles.voiceRow}>
      <TextInput
  style={styles.voiceBubble}
  placeholder="Type a message..."
  placeholderTextColor="#555"
  value={msgInput}
  onChangeText={sessionStarted ? setMsgInput : null}
/>
          <TouchableOpacity style={styles.voicePlayButton} onPress={handleSend}>
            <Image style={{width:16, height: 16, padding: 2}} source={require('../../../../assets/icons/ic_sent_message.png')} tintColor="#000" />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default ChatScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F9FF',
  },
header: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingHorizontal: 12,
  paddingVertical: 10,
  backgroundColor: '#DFF4FF',
  borderBottomWidth: 1,
  borderBottomColor: '#cbe7f2',
},
headerCenter: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  flex: 1,
},
avatar: {
  width: 40,
  height: 40,
  borderRadius: 20,
  marginRight: 8,
},

userInfo: {
  flexShrink: 1,
},
name: {
  fontWeight: '600',
  fontSize: 14,
  color: '#333',
},
status: {
  color: '#00b300',
  fontSize: 10,
  marginTop: 2,
},
sideButton: {
  width: 60,
},
expireIcon: {
  width: 20,
  height: 20,
  borderRadius: 20,
marginLeft: 5},
  chatArea: {
    flex: 1,
    padding: 16,
    justifyContent: 'flex-end',
  },
  incomingBubble: {
    alignSelf: 'flex-start',
    backgroundColor: '#ffffff',
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
    maxWidth: '80%',
    borderColor: '#eee',
    borderWidth: 1,
  },
  incomingText: {
    fontSize: 14,
    color: '#333',
  },
  outgoingBubble: {
    alignSelf: 'flex-end',
    backgroundColor: '#CDEEFF',
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
    maxWidth: '80%',
  },
  outgoingText: {
    fontSize: 14,
    color: '#333',
  },
  voiceRow: {
    flexDirection: 'row',
    alignSelf: 'flex-end',
    alignItems: 'center',
    marginTop: 8,
  },
  voiceBubble: {
    backgroundColor: '#DDF5FF',
    paddingVertical: 12,
    paddingHorizontal: 19,
    borderRadius: 20,
    marginRight: 5,
    width: '90%'
  },
  voiceText: {
    color: '#0077AA',
    fontWeight: '600',
  },
  voicePlayButton: {
    backgroundColor: '#CFFFE0',
    padding: 14,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },

systemMessageWrapper: {
  alignSelf: 'center',
  backgroundColor: '#f4fbd8ff',
  paddingVertical: 6,
  paddingHorizontal: 12,
  borderRadius: 10,
  marginVertical: 8,
},
systemMessageText: {
  fontSize: 12,
  color: 'black',
  textAlign: 'center',
},


});
