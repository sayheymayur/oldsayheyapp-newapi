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
      <View onPress={() => {}} style={styles.popupBackground}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <View
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                width: '100%',
                backgroundColor: 'white',
                padding: 25,
                borderRadius: 15,
              }}>
              <Text
                style={{
                  fontFamily: 'Nunito-Regular',
                  fontWeight: '800',
                  fontSize: 24,
                  color: Colors.black,
                  marginBottom: 5,
                }}>
                Your talktime is running low
              </Text>
              <Text
                style={{
                  fontWeight: '500',
                  fontSize: 12,
                  color: Colors.primaryBlue950,
                  marginBottom: 10,
                }}>
                ₹4 remaining. Minimum balance of ₹10 is required
              </Text>
              <Text
                style={{
                  fontWeight: '400',
                  fontSize: 16,
                  color: Colors.black,
                  marginBottom: 20,
                }}>
                Top up your wallet to connect to the call. Don’t worry, Arun
                will wait!
              </Text>
              <Text
                style={{
                  textAlign: 'center',
                  fontWeight: '400',
                  fontSize: 48,
                  color: Colors.black,
                  margin: 20,
                }}>
                ₹0
              </Text>
              <ScrollView
                showsHorizontalScrollIndicator={false}
                horizontal={true}
                scrollEnabled={true}
                contentContainerStyle={{
                  flexDirection: 'row',
                  marginBottom: 50,
                }}>
                <View style={{ margin: 20, marginLeft: 0 }}>
                  <View
                    style={{
                      backgroundColor: Colors.primaryBlue200,
                      padding: 10,

                      flexDirection: 'row',
                      borderRadius: 8,
                      borderWidth: recommended == 1 ? 2 : 0,
                      borderColor: Colors.primaryBlue600,
                      borderBottomLeftRadius: recommended == 1 ? 0 : 8,
                    }}>
                    <View style={{ marginRight: 10 }}>
                      <Text
                        style={{
                          fontWeight: '500',
                          fontSize: 18,
                          color: Colors.primaryBlue950,
                        }}>
                        ₹101
                      </Text>
                    </View>
                    <View>
                      <Text style={{ color: '#246892', fontSize: 12 }}>
                        25 min talktime
                      </Text>
                      <Text style={{ color: '#246892', fontSize: 12 }}>
                        500 messages
                      </Text>
                    </View>
                  </View>
                  {recommended == 1 && (
                    <View
                      style={{
                        backgroundColor: Colors.primaryBlue600,
                        width: '70%',
                        borderBottomLeftRadius: 2,
                        borderBottomRightRadius: 2,
                      }}>
                      <Text
                        style={{
                          fontSize: 8,
                          fontWeight: '500',
                          color: '#0A3047',
                          padding: 4,
                        }}>
                        Recommended
                      </Text>
                    </View>
                  )}
                </View>

                <View style={{ margin: 20, marginLeft: 0 }}>
                  <View
                    style={{
                      backgroundColor: Colors.primaryBlue200,
                      padding: 10,

                      flexDirection: 'row',
                      borderRadius: 8,
                      borderWidth: recommended == 2 ? 2 : 0,
                      borderColor: Colors.primaryBlue600,
                      borderBottomLeftRadius: recommended == 2 ? 0 : 8,
                    }}>
                    <View style={{ marginRight: 10 }}>
                      <Text
                        style={{
                          fontWeight: '500',
                          fontSize: 18,
                          color: Colors.primaryBlue950,
                        }}>
                        ₹102
                      </Text>
                    </View>
                    <View>
                      <Text style={{ color: '#246892', fontSize: 12 }}>
                        25 min talktime
                      </Text>
                      <Text style={{ color: '#246892', fontSize: 12 }}>
                        500 messages
                      </Text>
                    </View>
                  </View>
                  {recommended == 2 && (
                    <View
                      style={{
                        backgroundColor: Colors.primaryBlue600,
                        width: '70%',
                        borderBottomLeftRadius: 2,
                        borderBottomRightRadius: 2,
                      }}>
                      <Text
                        style={{
                          fontSize: 8,
                          fontWeight: '500',
                          color: '#0A3047',
                          padding: 4,
                        }}>
                        Recommended
                      </Text>
                    </View>
                  )}
                </View>

                <View style={{ margin: 20, marginLeft: 0 }}>
                  <View
                    style={{
                      backgroundColor: Colors.primaryBlue200,
                      padding: 10,

                      flexDirection: 'row',
                      borderRadius: 8,
                      borderWidth: recommended == 3 ? 2 : 0,
                      borderColor: Colors.primaryBlue600,
                      borderBottomLeftRadius: recommended == 3 ? 0 : 8,
                    }}>
                    <View style={{ marginRight: 10 }}>
                      <Text
                        style={{
                          fontWeight: '500',
                          fontSize: 18,
                          color: Colors.primaryBlue950,
                        }}>
                        ₹103
                      </Text>
                    </View>
                    <View>
                      <Text style={{ color: '#246892', fontSize: 12 }}>
                        25 min talktime
                      </Text>
                      <Text style={{ color: '#246892', fontSize: 12 }}>
                        500 messages
                      </Text>
                    </View>
                  </View>
                  {recommended == 3 && (
                    <View
                      style={{
                        backgroundColor: Colors.primaryBlue600,
                        width: '70%',
                        borderBottomLeftRadius: 2,
                        borderBottomRightRadius: 2,
                      }}>
                      <Text
                        style={{
                          fontSize: 8,
                          fontWeight: '500',
                          color: '#0A3047',
                          padding: 4,
                        }}>
                        Recommended
                      </Text>
                    </View>
                  )}
                </View>

                <View style={{ margin: 20, marginLeft: 0 }}>
                  <View
                    style={{
                      backgroundColor: Colors.primaryBlue200,
                      padding: 10,

                      flexDirection: 'row',
                      borderRadius: 8,
                      borderWidth: recommended == 4 ? 2 : 0,
                      borderColor: Colors.primaryBlue600,
                      borderBottomLeftRadius: recommended == 4 ? 0 : 8,
                    }}>
                    <View style={{ marginRight: 10 }}>
                      <Text
                        style={{
                          fontWeight: '500',
                          fontSize: 18,
                          color: Colors.primaryBlue950,
                        }}>
                        ₹104
                      </Text>
                    </View>
                    <View>
                      <Text style={{ color: '#246892', fontSize: 12 }}>
                        25 min talktime
                      </Text>
                      <Text style={{ color: '#246892', fontSize: 12 }}>
                        500 messages
                      </Text>
                    </View>
                  </View>
                  {recommended == 4 && (
                    <View
                      style={{
                        backgroundColor: Colors.primaryBlue600,
                        width: '70%',
                        borderBottomLeftRadius: 2,
                        borderBottomRightRadius: 2,
                      }}>
                      <Text
                        style={{
                          fontSize: 8,
                          fontWeight: '500',
                          color: '#0A3047',
                          padding: 4,
                        }}>
                        Recommended
                      </Text>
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
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginBottom: 50,
                }}>
                <Image
                  source={require('../../assets/secureIcon.png')}
                  style={{ width: 8, height: 10, marginRight: 5 }}
                />
                <Text
                  style={{
                    textAlign: 'center',
                    fontSize: 10,
                    color: '#737373',
                  }}>
                  100% secure, 200% anonymous
                </Text>
              </View>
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
  proceedBtn: {
    width: '30%',
    height: 50,
    marginRight: 20,
    backgroundColor: 'blue',
    justifyContent: 'center',
    alignItems: 'center',
  },
  proceedBtnNo: {
    width: '30%',
    height: 50,
    marginRight: 20,
    borderWidth: 2,
    borderColor: 'blue',
    justifyContent: 'center',
    alignItems: 'center',
  },
  nextText: {
    fontWeight: 'bold',
    color: 'white',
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
  modalText: {
    color: 'black',
    padding: 30,
    paddingBottom: 10,
    textAlign: 'center',
    fontWeight: 'bold',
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
});
