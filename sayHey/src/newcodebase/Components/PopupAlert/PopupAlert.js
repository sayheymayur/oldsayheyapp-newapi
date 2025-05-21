import {
  Dimensions,
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Colors from '../../Styles/Colors';
const windowHeight = Dimensions.get('window').height;
const width = Dimensions.get('window').width;

export default PopupAlert = props => {
  return (
    <Modal
      onRequestClose={() => props.closePopup()}
      animationType="slide"
      transparent={true}
      visible={true}>
      <View style={styles.popupBackground}>
        <TouchableOpacity
          onPress={() => props.closePopup()}
          style={{ flex: 1 }}>
          {/* A pressable area to close the popup */}
        </TouchableOpacity>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <View style={styles.modelContent}>
              <TouchableOpacity
                onPress={() => props.closePopup()}
                style={{
                  width: '100%',
                  flexDirection: 'row',
                  alignItems: 'flex-start',
                  justifyContent: 'flex-start',

                  marginBottom: 20,
                }}>
                <Image
                  source={require('../../assets/closeIcon1.png')}
                  style={{
                    width: 15,
                    height: 15,
                  }}
                />
              </TouchableOpacity>
              <Text
                style={{
                  fontWeight: '500',
                  fontSize: 18,
                  color: Colors.primaryBlue950,
                }}>
                {props.message}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  popupBackground: {
    height: windowHeight,
    backgroundColor: 'rgba(0,0,0,0.3)',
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
    justifyContent: 'flex-start',
    width: '100%',
    backgroundColor: 'white',
    padding: 25,
    paddingTop: 40,
    paddingBottom: 40,
    borderRadius: 15,
    minHeight: 200,
  },
});
