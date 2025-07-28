import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Colors from '../../Styles/Colors';
import { BaseUrl } from '../../Api/Url';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { useNavigation } from '@react-navigation/native';
import GlobalStyle from '../../Styles/GlobalStyle';
import { sendWSMessage, subscribeWs } from '../../Utils/ws';
import Toast from 'react-native-toast-message';
const windowHeight = Dimensions.get('window').height;

export default Header = () => {
  const navigation = useNavigation();
  const [balance, setBalance] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
      subscribeWs('wallet', 'header', (message) => {
      console.log("WalletWSHanlder on Header");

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
                setLoading(false);

}, []);

  const getUserWalletBalance = async () => {
    const userToken = await AsyncStorage.getItem('accessToken');
    console.log('userToken', userToken);
    axios
      .get(BaseUrl + 'sayhey/GetWalletBalance', {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${userToken}`,
        },
      })
      .then(async response => {
        if (response.data.success == true) {
          setBalance(response.data.data.amount);
          setLoading(false);
        }
      })
      .catch(error => {
        console.log('Error in getUserWalletBalance', error);
      });
  };
  if (Platform.OS == 'ios')
    return (
      <View
        style={[
          {
            height: 120,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          },
          GlobalStyle.paddingHorizontal,
          { backgroundColor: 'white', paddingTop: 60 },
        ]}>
        <View style={{ width: 80 }}>
          {/* placeholder for header alignment */}
        </View>
        <View style={{ flex: 1, alignItems: 'center' }}>
          <Image
            source={require('../../assets/sayheyLogo2.png')}
            style={{ width: 88, height: 22 }}
          />
        </View>
        {!loading && (
          <TouchableOpacity
            onPress={() => navigation.navigate('WalletScreen')}
            style={{ width: 80, alignItems: 'flex-end' }}>
            <Text style={styles.balanceText}>₹{balance}</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  else
    return (
      <View style={[styles.container, GlobalStyle.paddingHorizontal]}>
        <Image
          source={require('../../assets/sayheyLogo2.png')}
          style={{ width: 98, height: 25 }}
        />
        {!loading && (
          <TouchableOpacity
            onPress={() => navigation.navigate('WalletScreen')}
            style={styles.balanceContainer}>
            <Text style={styles.balanceText}>₹{balance}</Text>
          </TouchableOpacity>
        )}
      </View>
    );
};

const styles = StyleSheet.create({
  container: {
    height: 60,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  balanceContainer: {
    backgroundColor: Colors.primaryGreen400,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  balanceText: {
    color: '#1A4733',
    fontSize: 16,
    fontWeight: '500',
  },
});
