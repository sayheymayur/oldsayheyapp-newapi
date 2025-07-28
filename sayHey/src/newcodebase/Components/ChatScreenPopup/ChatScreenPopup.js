import { Dimensions, TouchableOpacity } from 'react-native';
import { Image, StyleSheet, Text, View } from 'react-native';
import Colors from '../../Styles/Colors';
import GlobalStyle from '../../Styles/GlobalStyle';
const screenWidth = Dimensions.get('screen').width;
export default ChatScreenPopup = props => {
    const backToChat = () => {
        props.backToChat(props.data);
    }
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.headerWrapper}>
          {props.listenerDetails.profilePhoto && (
            <Image
              source={{ uri: props.listenerDetails.profilePhoto }}
              style={styles.avatar}
            />
          )}
          <View style={styles.listenerDataWrapper}>
            {props.displayTime ? (
              <Text style={styles.listenerName}>
                Ongoing Chat with {props.listenerDetails.fullName}
              </Text>
            ) : (
              <Text style={styles.listenerName}>
                Chat with {props.listenerDetails.fullName}
              </Text>
            )}
            <View style={styles.listenerDetails}>
              {props.displayTime && (
                <Text style={styles.listenerDetailsText}>
                  {props.displayTime}
                </Text>
              )}
              {props.displayTime && (
                <Image
                  source={require('../../assets/dotIcon1.png')}
                  style={{ width: 4, height: 4, marginLeft: 4, marginRight: 4 }}
                />
              )}

              {props.displayTime ? (
                <Text style={styles.listenerDetailsText}>
                  {props.listenerDetails.fullName} is waiting for you
                </Text>
              ) : (
                <Text style={styles.listenerDetailsText}>
                  Waiting for {props.listenerDetails.fullName} to join
                </Text>
              )}
            </View>
            <View style={styles.buttonsWrapper}>
              <TouchableOpacity
                onPress={backToChat}
                style={{
                  flexDirection: 'row',
                  paddingVertical: 8,
                  paddingHorizontal: 16,
                  justifyContent: 'center',
                  alignItems: 'center',
                  backgroundColor: Colors.primaryGreen400,
                  borderRadius: 8,

                  marginRight: 15,
                }}>
                <Text
                  style={{ fontSize: 14, fontWeight: 600, color: '#1A4733' }}>
                  Back to chat
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() =>
                  props.displayTime
                    ? props.endCall()
                    : props.cancelSessionRequest(1)
                }
                style={{
                  flexDirection: 'row',
                  paddingVertical: 8,
                  paddingHorizontal: 16,
                  justifyContent: 'center',
                  alignItems: 'center',
                  backgroundColor: '#FFEEEE',
                  borderRadius: 8,

                  marginRight: 20,
                }}>
                <Text
                  style={{ fontSize: 14, fontWeight: 600, color: '#B3261E' }}>
                  End chat
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.ratingWrapper}>
            <Text style={styles.ratingText}>
              {props.listenerDetails.userRating}
            </Text>
            <Image
              source={require('../../assets/starIcon.png')}
              style={{ width: 12, height: 12 }}
            />
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: screenWidth * 0.08,
    borderBottomColor: '#EEEEEE',
    borderBottomWidth: 4,
  },
  content: {
    width: '100%',
    backgroundColor: 'white',
    elevation: 1,
    padding: 15,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#D9D9D9',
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
    backgroundColor: 'black',
    borderRadius: 20,
  },
  avatarOnline: {
    width: 40,
    height: 40,
    backgroundColor: 'black',
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#46D393',
  },
  listenerDataWrapper: {
    marginLeft: 10,
    width: '70%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  listenerName: { fontSize: 16, fontWeight: '500', color: Colors.black },
  listenerDetails: {
    marginTop: 5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  listenerDetailsText: {
    fontSize: 10,
    fontWeight: '400',
    color: Colors.black,
  },
  listenerBioText: {
    width: '100%',
    textAlign: 'left',
    fontSize: 12,
    fontWeight: '400',
    color: Colors.black,
  },
  ratingWrapper: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#DDF3F6',
    padding: 4,
    paddingLeft: 6,
    paddingRight: 6,
    borderRadius: 4,
  },
  ratingText: {
    marginRight: 5,
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primaryBlue950,
  },
  buttonsWrapper: {
    display: 'flex',
    justifyContent: 'flex-start',
    width: '100%',
    flexDirection: 'row',
    marginTop: 15,
  },
  btnText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primaryBlue950,
  },
});
