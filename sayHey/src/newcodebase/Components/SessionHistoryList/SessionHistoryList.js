import { StyleSheet, Text, View } from 'react-native';
import SessionDetails from '../SessionDetails/SessionDetails';
import Colors from '../../Styles/Colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { BaseUrl } from '../../Api/Url';

export default SessionHistoryList = props => {
  const [sessionList, setSessionList] = useState([]);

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
          setSessionList(response.data.data);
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
      {/* <SessionDetails type="call" />
      
      <SessionDetails type="chat" />
      <SessionDetails type="call" /> */}

      {sessionList.map((item, index) => {
        if (item.isDebit)
          return (
            <View key={index}>
              <SessionDetails data={item} />
            </View>
          );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'column',
    alignItems: 'center',
  },
  dateText: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.gray800,
  },
});
