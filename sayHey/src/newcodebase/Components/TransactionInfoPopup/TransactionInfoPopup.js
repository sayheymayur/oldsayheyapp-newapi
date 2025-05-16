import moment from 'moment';
import {
  Dimensions,
  Image,
  Linking,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { WebView } from 'react-native-webview';
const windowHeight = Dimensions.get('window').height;
const width = Dimensions.get('window').width;

export default TransactionInfoPopup = props => {
  return (
    <Modal animationType="slide" transparent={true} visible={true}>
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

                  marginBottom: 30,
                }}>
                <Image
                  source={require('../../assets/closeIcon1.png')}
                  style={{
                    width: 15,
                    height: 15,
                  }}
                />
              </TouchableOpacity>
              <View style={styles.infoWrapper}>
                <Text style={styles.title}>Transaction Type</Text>
                <Text style={styles.infoText}>
                  {props.data.transactionType}
                </Text>
              </View>
              <View style={styles.infoWrapper}>
                <Text style={styles.title}>Amount</Text>
                <Text style={styles.infoText}>₹{props.data.amount}</Text>
              </View>
              <View style={styles.infoWrapper}>
                <Text style={styles.title}>RefId</Text>
                <Text style={styles.infoText}>{props.data.clientRefId}</Text>
              </View>
              <View style={styles.infoWrapper}>
                <Text style={styles.title}>Date</Text>
                <Text style={styles.infoText}>
                  {moment(props.data?.createdDateTime).format(
                    'Do MMM YY, h:mm',
                  )}
                </Text>
              </View>
              {props.data.transactionType == 'WalletTopup' &&
                props.data.description == 'Wallet Topup' && (
                  <TouchableOpacity
                    style={[
                      GlobalStyle.fullBtn,
                      {
                        backgroundColor: Colors.primaryBlue400,
                        borderWidth: 0,
                        margin: 20,
                      },
                    ]}
                    onPress={() => {
                      Linking.openURL(props.data.sessionId);
                    }}>
                    <Text style={GlobalStyle.fullBtnText}>
                      Download Invoice
                    </Text>
                  </TouchableOpacity>
                )}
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
    minHeight: 300,
  },
  infoWrapper: {
    marginTop: 10,
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
  },
  title: { color: 'black', fontWeight: '400', fontSize: 14 },
  infoText: { color: 'black', fontWeight: 'bold', fontSize: 14 },
});
