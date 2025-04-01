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
import { useNavigation } from '@react-navigation/native';
const { width, height } = Dimensions.get('window');

export default CompleteProfileBanner = () => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      onPress={() => navigation.navigate('ProfileScreen')}
      style={[styles.container, GlobalStyle.paddingHorizontal]}>
      <Image
        resizeMode="contain"
        source={require('../../assets/ProfileIcon.png')}
        style={styles.profileIcon}
      />

      <Text style={styles.infoText}>
        Complete your profile to get more relevant listener matches. Tap here to
        add your age!
      </Text>
    </TouchableOpacity>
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
