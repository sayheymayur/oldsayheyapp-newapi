import {
  Dimensions,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  SafeAreaView,
  Image,
  TextInput,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Colors from '../../Styles/Colors';
import { useEffect, useState } from 'react';
import GlobalStyle from '../../Styles/GlobalStyle';
import TransactionList from '../../Components/TransactionList/TransactionList';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { BaseUrl } from '../../Api/Url';
import WalletRechargePopup from '../../Components/WalletRechargePopup/WalletRechargePopup';
import moment from 'moment';
import { sendWSMessage, subscribeWs } from '../../Utils/ws';
import Toast from 'react-native-toast-message';
const { width, height } = Dimensions.get('window');

export default WalletScreen = () => {
  const navigation = useNavigation();
  const [balance, setBalance] = useState('');
  const [lastRechargedOn, setLastRechargedOn] = useState(null);
  // '2025-04-29T18:18:45.453' test time stamp
  const [selectedAmount, setSelectedAmount] = useState(null);
  const [showPaymentPopup, setShowPaymentPopup] = useState(false);

  useEffect(() => {
      subscribeWs('wallet', 'walletscreen', (message) => {
      console.log("WalletWSHanlder on WalletScreen");

    const protocol = message.split('|')[2];
    const args = message.replace(`|wallet|${protocol}|`,'').split('|')
    console.log(args);
    switch (protocol) {
      case 'error': {
        console.log(`[WS WALLET ERROR]: ${args[0]}`)
      }
      break;
      case 'walletdetails' :
      case 'walletupdate' : {
        console.log('Wallet update request');
        console.log(args.join('|'));
        const data = JSON.parse(args.join('|'));
        setBalance(data.amount);
        console.log(balance);
      }
      break;
      case 'message': {
                 Toast.show({
      type: 'info',
      text1: 'Wallet updated',
      text2: args,
    });
        break;
      }
      case 'requestcancel': {
        const data = JSON.parse(args.join('|'));
        console.log('Session request cancelled by user');
        console.log(args.join('|'));
        _setPendingRequestList([]);
      }
      break;
      case 'init': {
        const data = JSON.parse(args.join('|'));
        console.log(args.join('|'));
        setSessionId(data.session_id);
        console.log('\n\n\n INITIATED \n\n\n');
        setPendingSessionListenerDetails(data);
      }
      break;
 default: {
        console.log(`[WS CALLSESSION 2] Invalid protocol received: ${protocol}`)
      }
    }
    
    }) 
  
      sendWSMessage(`>wallet\n/getwallet`);

}, []);

  const getUserWalletBalance = async () => {
    const userToken = await AsyncStorage.getItem('accessToken');
    console.log('userToken', userToken);
    await axios
      .get(BaseUrl + 'sayhey/GetWalletBalance', {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${userToken}`,
        },
      })
      .then(async response => {
        if (response.data.success == true) {
          console.log('Balance', response.data);
          setBalance(response.data.data.amount);
          // setLastRechargedOn(response.data.data.paymentDateTime);
          // setLoading(false);
        }
      })
      .catch(error => {
        console.log('Error in getUserWalletBalance', error);
      });
  };

  const handleAddMoney = amount => {
    setSelectedAmount(amount);
    setShowPaymentPopup(true);
  };

  const handleClosePopup = () => {
    setShowPaymentPopup(false);
    getUserWalletBalance();
  };
  convertDate = chatDateTime => {
    var msDiff = moment(chatDateTime).fromNow();
    return msDiff;
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Scrollable Content */}
      <View style={styles.contentWrapper}>
        {Platform.OS == 'android' && (
          <View style={styles.headerContainer}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Image
                source={require('../../assets/goBackIcon.png')}
                style={{ width: 16, height: 12, marginRight: 10 }}
              />
            </TouchableOpacity>
            <Text
              style={{ fontSize: 16, fontWeight: '500', color: Colors.black }}>
              Wallet
            </Text>
          </View>
        )}
        {Platform.OS == 'ios' && (
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottomColor: '#ADADAD59',
              borderBottomWidth: 1,
              padding: 20,
            }}>
            <TouchableOpacity
              style={{ width: 50 }}
              onPress={() => navigation.goBack()}>
              <Image
                source={require('../../assets/backIcon.png')}
                style={{ width: 12, height: 17 }}
              />
            </TouchableOpacity>
            <Text
              style={{ fontSize: 16, fontWeight: '500', color: Colors.black }}>
              Wallet
            </Text>
            <View style={{ width: 50 }}></View>
          </View>
        )}

        {showPaymentPopup && (
          <WalletRechargePopup
            balance={balance}
            selectedAmount={selectedAmount}
            closePopup={() => handleClosePopup()}
          />
        )}

        <View style={styles.balanceContainer}>
          {balance != null && (
            <Text
              style={{ fontSize: 48, fontWeight: 400, color: Colors.black }}>
              ₹{balance}
            </Text>
          )}
          <Text
            style={{
              fontSize: 14,
              fontWeight: 500,
              color: Colors.primaryBlue950,
            }}>
            Available balance
            {lastRechargedOn !== null
              ? '. Last recharged ' + convertDate(lastRechargedOn)
              : null}
          </Text>
        </View>

        <View style={styles.actionContainer}>
          <TouchableOpacity
            onPress={() => handleAddMoney('200')}
            style={[
              GlobalStyle.halfBtn,
              { width: '30%', backgroundColor: Colors.primaryGreen400 },
            ]}>
            <Text style={{ fontWeight: '700', fontSize: 16, color: '#1A4733' }}>
              Add ₹200
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => handleAddMoney('500')}
            style={[
              GlobalStyle.halfBtn,
              { width: '30%', backgroundColor: Colors.primaryGreen400 },
            ]}>
            <Text style={{ fontWeight: '700', fontSize: 16, color: '#1A4733' }}>
              Add ₹500
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => handleAddMoney(null)}
            style={[
              GlobalStyle.halfBtn,
              { width: '30%', backgroundColor: Colors.primaryGreen400 },
            ]}>
            <Text style={{ fontWeight: '700', fontSize: 16, color: '#1A4733' }}>
              Add Money
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.bannerContainer}>
          <View
            style={{
              height: 50,
              width: 50,

              borderRadius: 8,
              marginRight: 15,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Image
              style={{
                width: 40,
                height: 40,
              }}
              source={require('../../assets/offer_illustration.png')}
            />
          </View>
          <Text
            style={{
              flex: 1,
              fonsize: 14,
              fontWeight: 500,
              color: Colors.primaryBlue950,
            }}>
            Get an additional 20% bonus on every recharge of ₹100 and above.
            Offer ends soon!
          </Text>
        </View>

        {!showPaymentPopup && <TransactionList />}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },

  contentWrapper: {
    flex: 1,
  },
  scrollContent: {
    paddingVertical: 0,
  },
  headerContainer: {
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: width * 0.08,
  },
  balanceContainer: {
    padding: width * 0.08,
  },
  actionContainer: {
    paddingHorizontal: width * 0.08,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  bannerContainer: {
    backgroundColor: Colors.primaryBlue200,
    margin: 25,
    marginHorizontal: width * 0.08,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderRadius: 9,
  },
});
