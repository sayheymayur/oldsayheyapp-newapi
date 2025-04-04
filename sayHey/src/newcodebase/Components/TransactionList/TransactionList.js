import { Dimensions, StyleSheet, Text, View } from 'react-native';
import SessionDetails from '../SessionDetails/SessionDetails';
import Colors from '../../Styles/Colors';
import Transaction from '../Transaction/Transaction';
import { BaseUrl } from '../../Api/Url';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import axios from 'axios';
const { width, height } = Dimensions.get('window');

export default TransactionList = props => {
  const [transactionsList, setTransactionsList] = useState([]);

  useEffect(() => {
    getTransactions();
  }, []);

  const getTransactions = async () => {
    const userToken = await AsyncStorage.getItem('accessToken');
    await axios
      .get(BaseUrl + 'sayhey/GetUserLedger', {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${userToken}`,
        },
      })
      .then(async response => {
        if (response.data.success == true) {
          console.log('getTransactions api res', response.data.data);
          setTransactionsList(response.data.data);
        }
      })
      .catch(error => {
        console.log('getTransactions api error', error);
      });
  };
  return (
    <View style={styles.container}>
      {/* <View style={{ width: '100%', marginTop: 20 }}>
        <Text style={styles.dateText}>Today</Text>
      </View>
      <View style={{ width: '100%', marginTop: 20 }}>
        <Text style={styles.dateText}>Yesterday</Text>
      </View> */}
      {transactionsList.map((item, index) => {
        return (
          <View key={index}>
            <Transaction
              data={item}
              type={item.isCredit ? 'credit' : item.isDebit ? 'debit' : 'none'}
            />
          </View>
        );
      })}

      {/* <Transaction type="debit" />
      <Transaction type="credit" /> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'column',
    alignItems: 'center',
    paddingHorizontal: width * 0.08,
    borderTopColor: '#EEEEEE',
    borderTopWidth: 8,
  },
  dateText: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.gray800,
  },
});
