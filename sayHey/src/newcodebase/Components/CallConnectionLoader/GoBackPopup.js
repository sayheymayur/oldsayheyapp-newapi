import {
  Dimensions,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Colors from '../../Styles/Colors';
import GlobalStyle from '../../Styles/GlobalStyle';
const { width, height } = Dimensions.get('window');
export default GoBackPopup = props => {
  return (
    <View style={styles.popupBackground}>
      <TouchableOpacity
        onPress={() => props.keepWaitingPress()}
        style={{ flex: 1 }}>
        {/* A pressable area to close the popup */}
      </TouchableOpacity>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <View style={styles.modelContent}>
            <Text
              style={{
                width: '100%',
                color: Colors.black,
                fontFamily: 'Nunito-Bold',
                fontSize: 24,
                textAlign: 'left',
                marginBottom: 10,
              }}>
              Dont go just yet
            </Text>
            <Text
              style={{
                width: '100%',
                color: Colors.black,
                fontSize: 16,
                fontWeight: '400',
                textAlign: 'left',
                marginBottom: 15,
              }}>
              {props.listenerName} will be with you in a sec
            </Text>
            <View
              style={{ flexDirection: 'row', padding: 15, marginBottom: 20 }}>
              <TouchableOpacity
                onPress={() => props.goBackPress()}
                style={{
                  backgroundColor: Colors.primaryGreen400,
                  paddingVertical: 12,
                  paddingHorizontal: 16,
                  borderRadius: 8,
                  marginRight: 20,
                }}>
                <Text
                  style={{
                    color: '#1A4733',
                    fontSize: 16,
                    fontWeight: '700',
                  }}>
                  Go back
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => props.keepWaitingPress()}
                style={{
                  backgroundColor: Colors.primaryBlue400,
                  paddingVertical: 12,
                  paddingHorizontal: 16,
                  borderRadius: 8,
                }}>
                <Text
                  style={{
                    color: Colors.primaryBlue950,
                    fontSize: 16,
                    fontWeight: '700',
                  }}>
                  Keep waiting
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  popupBackground: {
    height: height,
    backgroundColor: 'rgba(0,0,0,0.3)',
    zIndex: 3,
  },
  centeredView: {
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    marginTop: 40,
  },
  modalView: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
    position: 'absolute',
    width: '100%',
    backgroundColor: 'white',
    bottom: 0,
    alignItems: 'center',
    shadowColor: 'lightgrey',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 10,
  },
  modelContent: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    backgroundColor: 'white',
    padding: 25,
    paddingTop: 40,
    borderRadius: 15,
  },
});
