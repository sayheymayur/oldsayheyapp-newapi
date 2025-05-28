import {
  Dimensions,
  FlatList,
  Platform,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import SessionDetails from '../SessionDetails/SessionDetails';
import Colors from '../../Styles/Colors';
import Transaction from '../Transaction/Transaction';
import { BaseUrl } from '../../Api/Url';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import { useImmer } from 'use-immer';
const { width, height } = Dimensions.get('window');

export default TransactionList = props => {
  const flatListRef = useRef();
  const [transactionsList, setTransactionsList] = useImmer([]);
  const [pageIndex, setPageIndex] = useImmer(1);
  const [refreshing, setRefreshing] = useImmer(false);
  const [
    onEndReachedCalledDuringMomentum,
    setOnEndReachedCalledDuringMomentum,
  ] = useImmer(false);

  useEffect(() => {
    getTransactions(1);
  }, []);

  useEffect(() => {
    if (pageIndex > 1) {
      getTransactions(pageIndex);
    }
  }, [pageIndex]);

  const getTransactions = async index => {
    const userToken = await AsyncStorage.getItem('accessToken');
    await axios
      .get(
        // BaseUrl + 'sayhey/GetUserLedger',
        `${BaseUrl}sayhey/GetUserLedger?pageIndex=${index}&pageSize=${20}`,
        {
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${userToken}`,
          },
        },
      )
      .then(async response => {
        if (response.data.success == true) {
          console.log('getTransactions api res', index, response.data.data);
          const newData = response.data.data;

          if (index == 1) {
            setTransactionsList(draft => {
              draft = newData;
              console.log('transaction data after refresh', draft.length);
              return draft;
            });
          } else {
            setTransactionsList(draft => {
              draft.push(...newData);
              console.log('transaction data after handlemore', draft.length);
              return draft;
            });
          }
        }
      })
      .catch(error => {
        console.log('getTransactions api error', error);
      });
    setRefreshing(false);
  };

  const onRefresh = async () => {
    flatListRef.current.scrollToOffset({ animated: true, offset: 0 });
    setRefreshing(true);
    setTransactionsList([]); // Clear the current list
    setPageIndex(draft => {
      draft = 1; // Reset the page index to 1
      return draft;
    }); // Reset to the first page
    getTransactions(1);
  };

  const handleMore = async () => {
    if (!onEndReachedCalledDuringMomentum) {
      setOnEndReachedCalledDuringMomentum(true); // Set the flag to true
      setPageIndex(draft => draft + 1);
    }
  };

  const renderTransactionView = ({ item, index }) => {
    // console.log('renderPost item ', item);
    // return <Post refresh={() => onRefresh()} data={item} />;
    return (
      <View key={index}>
        <Transaction
          data={item}
          type={item.isCredit ? 'credit' : item.isDebit ? 'debit' : 'none'}
        />
      </View>
    );
  };
  return (
    // <View style={styles.container}>
    //   {transactionsList.map((item, index) => {
    //     return (
    //       <View key={index}>
    //         <Transaction
    //           data={item}
    //           type={item.isCredit ? 'credit' : item.isDebit ? 'debit' : 'none'}
    //         />
    //       </View>
    //     );
    //   })}
    // </View>
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        showsVerticalScrollIndicator={false}
        data={transactionsList}
        renderItem={({ item, index }) => renderTransactionView({ item, index })}
        keyExtractor={(item, index) => index.toString()} // Use a unique key for each item
        onEndReached={handleMore} // Load more data when the end is reached
        onEndReachedThreshold={0.8} // Trigger `handleMore` when 50% of the list is scrolled
        onMomentumScrollBegin={() => setOnEndReachedCalledDuringMomentum(false)} // Reset the flag
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        // ListFooterComponent={
        //   refreshing ? <ActivityIndicator size="small" color="#0000ff" /> : null
        // }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    flexDirection: 'column',
    alignItems: 'center',
    paddingHorizontal: width * 0.08,
    borderTopColor: '#ADADAD59',
    borderTopWidth: Platform.OS == 'ios' ? 1 : 8,
  },
  dateText: {
    fontSize: 12,
    fontWeight: '500',
    color: Colors.gray800,
  },
});
