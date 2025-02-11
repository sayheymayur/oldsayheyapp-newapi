import {
  Dimensions,
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Image,
} from 'react-native';
import BackgroundBlue from '../../Components/Background/BackgroundBlue';
import AvatarGroup from '../../Components/AvatarGroup/AvatarGroup';
import Colors from '../../Styles/Colors';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import MatchListenerLoader from '../../Components/MatchListenerLoader/MatchListenerLoader';
import OnlineCallView from '../../Components/OnlineCallView/OnlineCallView';
const { width, height } = Dimensions.get('window');

const MatchListenerScreen = () => {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading ? (
        <MatchListenerLoader showCallUi={() => setLoading(false)} />
      ) : (
        <OnlineCallView />
      )}
    </>
  );
};

export default MatchListenerScreen;

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    width: width,
    height: height,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    padding: width * 0.08,
  },
});
