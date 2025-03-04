import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Colors from '../../Styles/Colors';
import GlobalStyle from '../../Styles/GlobalStyle';
const { width, height } = Dimensions.get('window');

export default CompleteProfileBanner = () => {
  return (
    <View style={[styles.container, GlobalStyle.paddingHorizontal]}>
      <Image
        resizeMode="contain"
        source={require('../../assets/profileIcon.png')}
        style={styles.profileIcon}
      />

      <Text style={styles.infoText}>
        Complete your profile to get more relevant listener matches. Tap here to
        add your age!
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 100,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.primaryGreen400,
  },
  profileIcon: { width: 24, height: 24, marginRight: 15 },

  infoText: {
    flex: 1,
    color: '#1A4733',
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 21,
  },
});
