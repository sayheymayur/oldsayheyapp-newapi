import { FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import SessionDetails from '../SessionDetails/SessionDetails';
import Colors from '../../Styles/Colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { BaseUrl } from '../../Api/Url';
import { useImmer } from 'use-immer';

export default SessionHistoryList = props => {
  const [sessionsList, setSessionsList] = useImmer([]);
  const [pageIndex, setPageIndex] = useImmer(1);
  const [refreshing, setRefreshing] = useImmer(false);
  const [
    onEndReachedCalledDuringMomentum,
    setOnEndReachedCalledDuringMomentum,
  ] = useImmer(false);

  useEffect(() => {
    getSessions(1);
  }, []);

  useEffect(() => {
    if (pageIndex > 1) {
      getSessions(pageIndex);
    }
  }, [pageIndex]);

  const getSessions = async index => {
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
          console.log('getSessions api res', index, response.data.data.length);
          const newData = response.data.data;
          setSessionsList(draft => {
            draft.push(...newData);
          });
        }
      })
      .catch(error => {
        console.log('getSessions api error', error);
      });
  };

  const onRefresh = async () => {
    setRefreshing(true);
    setSessionsList([]); // Clear the current list
    setPageIndex(1); // Reset to the first page
    getSessions(1);
    setRefreshing(false);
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
        <SessionDetails data={item} />
      </View>
    );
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

      {/* {sessionList.map((item, index) => {
        if (item.isDebit)
          return (
            <View key={index}>
              <SessionDetails data={item} />
            </View>
          );
      })} */}

      <FlatList
        showsVerticalScrollIndicator={false}
        data={sessionsList}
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
