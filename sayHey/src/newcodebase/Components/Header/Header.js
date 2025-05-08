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
const windowHeight = Dimensions.get('window').height;

export default Header = () => {
  const navigation = useNavigation();
  const [balance, setBalance] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getUserWalletBalance();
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
