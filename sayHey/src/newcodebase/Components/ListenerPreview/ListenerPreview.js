import {
  View,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';
import Colors from '../../Styles/Colors';
import GlobalStyle from '../../Styles/GlobalStyle';

const ListenerPreview = props => {
  if (props.listenerDetails === 0) {
    return (
      <View>
        <Text style={{margin: 'auto', marginTop: 160, fontSize: 16, fontWeight: 600}}>
          No listeners found.
        </Text>
      </View>
    )
  }
  return (
    <Pressable
      onPress={() => props.onClickCallBtn(props.listenerDetails, false)}
      style={styles.container}>
      <View style={styles.headerWrapper}>
        {props.listenerDetails.profilePhoto && (
          <Image
            source={{ uri: props.listenerDetails.profilePhoto }}
            style={
              props.listenerDetails.availStatus == 1 ||
              props.listenerDetails.availStatus == 3
                ? styles.avatarOnline
                : styles.avatar
            }
          />
        )}
        <View style={styles.listenerDataWrapper}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={styles.listenerName}>
              {props.listenerDetails.fullName}
             
            </Text>
            {props.listenerDetails.availStatus == 1 ||
            props.listenerDetails.availStatus == 3 ? (
              <Image
                source={require('../../assets/onlineIcon.png')}
                style={{ marginLeft: 5, width: 12, height: 11 }}
              />
            ) : null}

          </View>
          <View style={styles.listenerDetails}>
            {props.listenerDetails.gender?.length > 0 && (
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: '400',
                  color: Colors.black,
                }}>
                {props.listenerDetails.gender}, {props.listenerDetails.age}{' '}
                years
              </Text>
            )}

            {props.listenerDetails.gender?.length > 0 && (
              <Image
                source={require('../../assets/dotIcon1.png')}
                style={{
                  width: 4,
                  height: 4,
                  marginLeft: 4,
                  marginRight: 4,
                }}
              />
            )}
            <Text style={styles.listenerDetailsText}>
              {props.listenerDetails.totalSessions} people helped
            </Text>
          </View>
          {props.listenerDetails.languageKnown?.length > 0 && (
            <View style={styles.listenerDetails}>
              <Text style={[styles.listenerDetailsText, { fontSize: 10 }]}>
                {props.listenerDetails.languageKnown?.trim()}
              </Text>
            </View>
          )}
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
      <View
        style={{
          width: '100%',
          marginTop: 20,
          marginBottom: 20,
        }}>
        <Text style={styles.listenerBioText}>
          {props.listenerDetails.bio?.slice(0, 200)}
        </Text>
        {props.listenerDetails.bio?.length > 200 && (
          <View>
            <Text
              style={{
                fontSize: 14,
                fontWeight: '600',
                color: '#54A4C7',
              }}>
              ...read more
            </Text>
          </View>
        )}
      </View>

      <View
        pointerEvents={
          props.listenerDetails.availStatus == 1 ||
          props.listenerDetails.availStatus == 3
            ? 'auto'
            : 'none'
        }
        style={styles.buttonsWrapper}>
        <TouchableOpacity
          onPress={() => props.onClickCallBtn(props.listenerDetails, true)}
          style={[
            GlobalStyle.smallBtn,
            {
              backgroundColor:
                props.listenerDetails.availStatus == 1 ||
                props.listenerDetails.availStatus == 3
                  ? '#DDF3F6'
                  : '#e6e6e6',
              width: '48%',
              borderRadius: Platform.OS == 'ios' ? 70 : 12,
            },
          ]}>
            {props.sessionType === 'chat' ? 
          <Image
            source={require(`../../assets/chatIcon1.png`)}
            style={{ width: 12, height: 12 }}
          /> : 
             <Image
            source={require(`../../assets/callIcon2.png`)}
            style={{ width: 12, height: 12 }}
          /> 
            }
          <Text style={styles.btnText}>{props.sessionType === 'chat' ? 'Chat' : 'Call'}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            GlobalStyle.smallBtn,
            {
              backgroundColor: 'transparent',
              width: '48%',
              borderRadius: Platform.OS == 'ios' ? 70 : 12,
              opacity: 1,
            },
          ]}
          disabled={true}>
          <Text style={[styles.btnText, { fontSize: 18, color:           props.listenerDetails.availStatus == 1 ||
          props.listenerDetails.availStatus == 3
            ? 'green' : 'grey'}]}> ₹ {props.sessionType === 'chat' ? props.listenerDetails.chatRate : props.listenerDetails.callRate}/min</Text>
        </TouchableOpacity>
      </View>
    </Pressable>
  );
};

export default ListenerPreview;

const styles = StyleSheet.create({
  container: {
    paddingVertical: 25,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomColor: '#E8E8E8',
    borderBottomWidth: 1,
  },
  headerWrapper: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  avatar: {
    width: 50,
    height: 50,
    backgroundColor: 'black',
    borderRadius: 25,
  },
  avatarOnline: {
    width: 50,
    height: 50,
    backgroundColor: 'black',
    borderRadius: 25,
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
    marginTop: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  listenerDetailsText: {
    fontSize: 12,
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
    justifyContent: 'space-between',
    width: '100%',
    flexDirection: 'row',
  },
  btnText: {
    marginLeft: 10,
    fontSize: 16,
    fontWeight: '700',
    color: Colors.primaryBlue950,
  },
});
