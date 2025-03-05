import {
  Dimensions,
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import CallScreen from '../../Screens/CallScreen/CallScreen';
const windowHeight = Dimensions.get('window').height;

export default CallFullWindow = props => {
  return (
    <Modal animationType="slide" transparent={true} visible={true}>
      <View style={styles.popupBackground}>
        <TouchableOpacity onPress={() => props.minimiseWindow()}>
          <Image
            source={require('../../assets/closeIcon1.png')}
            style={{ width: 16, height: 12, margin: 10 }}
          />
        </TouchableOpacity>
        <CallScreen
          listenerDetails={props.listenerDetails}
          sessionId={props.sessionId}
        />
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  popupBackground: {
    height: windowHeight,
    backgroundColor: 'white',
  },
  centeredView: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  modalView: {
    width: '100%',
    backgroundColor: 'white',
  },
});
