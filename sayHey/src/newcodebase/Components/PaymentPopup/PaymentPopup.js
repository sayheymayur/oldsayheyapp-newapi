import React, { useEffect, useState } from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
  Image,
  ScrollView,
} from 'react-native';
import Colors from '../../Styles/Colors';

const windowHeight = Dimensions.get('window').height;

export default PaymentPopup = props => {
  const [recommended, setRecommended] = useState(2);
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={true}
      onRequestClose={() => {}}>
      <TouchableOpacity
        onPress={() => {
          props.closePopup();
        }}
        style={styles.popupBackground}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <View style={styles.modelContent}>
              <Text style={styles.heading}>Your talktime is running low</Text>
              <Text style={styles.infoText1}>
                ₹4 remaining. Minimum balance of ₹10 is required
              </Text>
              <Text style={styles.infoText2}>
                Top up your wallet to connect to the call. Don’t worry, Arun
                will wait!
              </Text>
              <Text style={styles.amountText}>₹0</Text>
              <ScrollView
                showsHorizontalScrollIndicator={false}
                horizontal={true}
                scrollEnabled={true}
                contentContainerStyle={styles.paymentOptionScrollview}>
                <View style={styles.paymentOptionContainer}>
                  <View
                    style={
                      recommended == 1
                        ? styles.paymentOptionRecommended
                        : styles.paymentOption
                    }>
                    <View style={{ marginRight: 10 }}>
                      <Text style={styles.paymentOptionAmountText}>₹101</Text>
                    </View>
                    <View>
                      <Text style={styles.paymentOptionDetails}>
                        25 min talktime
                      </Text>
                      <Text style={styles.paymentOptionDetails}>
                        500 messages
                      </Text>
                    </View>
                  </View>
                  {recommended == 1 && (
                    <View style={styles.recommendedIndicator}>
                      <Text style={styles.recommendedText}>Recommended</Text>
                    </View>
                  )}
                </View>

                <View style={styles.paymentOptionContainer}>
                  <View
                    style={
                      recommended == 2
                        ? styles.paymentOptionRecommended
                        : styles.paymentOption
                    }>
                    <View style={{ marginRight: 10 }}>
                      <Text style={styles.paymentOptionAmountText}>₹102</Text>
                    </View>
                    <View>
                      <Text style={styles.paymentOptionDetails}>
                        25 min talktime
                      </Text>
                      <Text style={styles.paymentOptionDetails}>
                        500 messages
                      </Text>
                    </View>
                  </View>
                  {recommended == 2 && (
                    <View style={styles.recommendedIndicator}>
                      <Text style={styles.recommendedText}>Recommended</Text>
                    </View>
                  )}
                </View>

                <View style={styles.paymentOptionContainer}>
                  <View
                    style={
                      recommended == 3
                        ? styles.paymentOptionRecommended
                        : styles.paymentOption
                    }>
                    <View style={{ marginRight: 10 }}>
                      <Text style={styles.paymentOptionAmountText}>₹103</Text>
                    </View>
                    <View>
                      <Text style={styles.paymentOptionDetails}>
                        25 min talktime
                      </Text>
                      <Text style={styles.paymentOptionDetails}>
                        500 messages
                      </Text>
                    </View>
                  </View>
                  {recommended == 3 && (
                    <View style={styles.recommendedIndicator}>
                      <Text style={styles.recommendedText}>Recommended</Text>
                    </View>
                  )}
                </View>

                <View style={styles.paymentOptionContainer}>
                  <View
                    style={
                      recommended == 4
                        ? styles.paymentOptionRecommended
                        : styles.paymentOption
                    }>
                    <View style={{ marginRight: 10 }}>
                      <Text style={styles.paymentOptionAmountText}>₹104</Text>
                    </View>
                    <View>
                      <Text style={styles.paymentOptionDetails}>
                        25 min talktime
                      </Text>
                      <Text style={styles.paymentOptionDetails}>
                        500 messages
                      </Text>
                    </View>
                  </View>
                  {recommended == 4 && (
                    <View style={styles.recommendedIndicator}>
                      <Text style={styles.recommendedText}>Recommended</Text>
                    </View>
                  )}
                </View>
              </ScrollView>

              <View style={styles.btnContainer}>
                <TouchableOpacity
                  onPress={() => navigation.navigate('MatchListenerScreen')}
                  style={[
                    GlobalStyle.halfBtn,
                    {
                      width: 180,
                      borderWidth: 0,
                      backgroundColor: Colors.primaryGreen400,
                    },
                  ]}>
                  <Text style={styles.btnText}>Make Payment</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.securedContainer}>
                <Image
                  source={require('../../assets/secureIcon.png')}
                  style={styles.securedImage}
                />
                <Text style={styles.securedText}>
                  100% secure, 200% anonymous
                </Text>
              </View>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};
const styles = StyleSheet.create({
  popupBackground: {
    height: windowHeight,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  centeredView: {
    flex: 1,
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
    justifyContent: 'center',
    width: '100%',
    backgroundColor: 'white',
    padding: 25,
    borderRadius: 15,
  },
  heading: {
    fontFamily: 'Nunito-Regular',
    fontWeight: '800',
    fontSize: 24,
    color: Colors.black,
    marginBottom: 5,
  },
  infoText1: {
    fontWeight: '500',
    fontSize: 12,
    color: Colors.primaryBlue950,
    marginBottom: 10,
  },
  infoText2: {
    fontWeight: '400',
    fontSize: 16,
    color: Colors.black,
    marginBottom: 20,
  },
  amountText: {
    textAlign: 'center',
    fontWeight: '400',
    fontSize: 48,
    color: Colors.black,
    margin: 10,
  },
  paymentOptionScrollview: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  paymentOptionContainer: { margin: 20, marginLeft: 0 },
  paymentOption: {
    backgroundColor: Colors.primaryBlue200,
    padding: 10,

    flexDirection: 'row',
    borderRadius: 8,
    borderWidth: 0,
    borderColor: Colors.primaryBlue600,
    borderBottomLeftRadius: 8,
  },
  paymentOptionRecommended: {
    backgroundColor: Colors.primaryBlue200,
    padding: 10,

    flexDirection: 'row',
    borderRadius: 8,
    borderWidth: 2,
    borderColor: Colors.primaryBlue600,
    borderBottomLeftRadius: 0,
  },
  paymentOptionAmountText: {
    fontWeight: '500',
    fontSize: 18,
    color: Colors.primaryBlue950,
  },
  paymentOptionDetails: { color: '#246892', fontSize: 12 },
  recommendedIndicator: {
    backgroundColor: Colors.primaryBlue600,
    width: '70%',
    borderBottomLeftRadius: 2,
    borderBottomRightRadius: 2,
  },
  recommendedText: {
    fontSize: 8,
    fontWeight: '500',
    color: '#0A3047',
    padding: 4,
  },
  btnContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 5,
  },
  btnText: {
    marginLeft: 10,
    fontSize: 16,
    fontWeight: '700',
    color: '#1A4733',
  },
  securedContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  securedImage: { width: 8, height: 10, marginRight: 5 },
  securedText: {
    textAlign: 'center',
    fontSize: 10,
    color: '#737373',
  },
});
