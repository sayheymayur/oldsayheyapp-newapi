import {
  Dimensions,
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Image,
} from 'react-native';
import BackgroundBlue from '../Background/BackgroundBlue';
import AvatarGroup from '../AvatarGroup/AvatarGroup';
import Colors from '../../Styles/Colors';
import { useNavigation } from '@react-navigation/native';
const { width, height } = Dimensions.get('window');

const MatchListenerLoader = props => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <BackgroundBlue
        width={width}
        height={height}
        style={{ zIndex: -1, elevation: -1, position: 'absolute' }}
      />
      <View>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{ marginBottom: 20 }}>
          <Image
            source={require('../../assets/closeIcon1.png')}
            style={{ width: 14, height: 14 }}
          />
        </TouchableOpacity>
        <Text style={styles.headingText}>Give us a sec</Text>

        <Text style={styles.paragraph}>
          We’re figuring out who’s the best match for you from our community of
          expertly trained listeners
        </Text>
        <View style={styles.avatarWrapper}>
          <AvatarGroup
            data={[
              {
                profilePhoto: 'https://placehold.co/100x100/orange/orange.jpg',
              },
              {
                profilePhoto:
                  'https://placehold.co/100x100/lightblue/lightblue.jpg',
              },
              { profilePhoto: 'https://placehold.co/100x100/green/green.jpg' },
              {
                profilePhoto: 'https://placehold.co/100x100/purple/purple.jpg',
              },
              { profilePhoto: 'https://placehold.co/100x100/brown/brown.jpg' },
            ]}
          />
          <Text style={styles.avatarMoreText}>+ 600 more</Text>
        </View>
      </View>
      <TouchableOpacity
        onPress={() => props.showCallUi()}
        style={styles.profileImageWrapper}>
        <View style={styles.profileImagePlaceholder}></View>
      </TouchableOpacity>
      <View style={styles.actionButtonWrapper}>
        <View style={styles.actionButtonPlaceholder}></View>
        <View style={styles.actionButtonPlaceholder}></View>
        <View style={styles.actionButtonPlaceholder}></View>
      </View>
    </View>
  );
};

export default MatchListenerLoader;

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    width: width,
    height: height,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    padding: width * 0.08,
    paddingTop: Platform.OS == 'ios' ? width * 0.08 * 2 : width * 0.08,
  },
  headingText: {
    fontFamily: 'Nunito-Regular',
    fontWeight: '800',
    color: Colors.black,
    fontSize: 32,
  },
  paragraph: {
    fontWeight: '400',
    color: Colors.black,
    fontSize: 16,
    marginTop: 15,
    marginBottom: 15,
  },
  avatarWrapper: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  avatarMoreText: {
    marginLeft: 15,
    fontSize: 12,
    color: Colors.black,
    fontWeight: '500',
  },
  profileImageWrapper: { justifyContent: 'center', alignItems: 'center' },
  profileImagePlaceholder: {
    backgroundColor: '#DEF3F7',
    minWidth: 150,
    minHeight: 150,
    borderRadius: 150,
  },
  actionButtonWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 50,
  },
  actionButtonPlaceholder: {
    backgroundColor: '#DEF3F7',
    minWidth: 60,
    minHeight: 60,
    borderRadius: 60,
  },
});
