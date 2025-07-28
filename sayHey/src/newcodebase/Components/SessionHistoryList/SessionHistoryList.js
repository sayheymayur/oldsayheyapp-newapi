import { Alert, FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import SessionDetails from '../SessionDetails/SessionDetails';
import Colors from '../../Styles/Colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { useEffect, useRef, useState } from 'react';
import { BaseUrl } from '../../Api/Url';
import { useImmer } from 'use-immer';
import { sendWSMessage, subscribeWs } from '../../Utils/ws';
import Toast from 'react-native-toast-message';

export default SessionHistoryList = props => {
  const flatListRef = useRef();
  const [sessionsList, setSessionsList] = useImmer([]);
  const [pageIndex, setPageIndex] = useImmer(1);
  const [refreshing, setRefreshing] = useImmer(false);
  const [
    onEndReachedCalledDuringMomentum,
    setOnEndReachedCalledDuringMomentum,
  ] = useImmer(false);

   useEffect(() => {

    subscribeWs('callsession', 'historyscreen', (message) => {
      try {
        console.log("[WS message]", message);
        Toast.show({
          type: 'info',
          text1: 'HistoryScreen',
          text2: message,
        });
    
        const protocol = message.split('|')[2];
        const args = message.replace(`|callsession|${protocol}|`,'').split('|');

            switch (protocol) {
              case 'sessionhistory':
                const historyData = JSON.parse(args.join('|'));
                setSessionsList(historyData);
                console.log('My session history');
                setRefreshing(false);

                break;
              default:
                console.log(`[WS CALLSESSION] Invalid protocol received: ${protocol}`);
            }
          } catch (err) {
            Alert.alert("[WS ERROR]", err.message);
            console.error(err)
          }

    })
    sendWSMessage(`>call\n/sessionhistory 1, 4`);

  }, []);
  useEffect(() => {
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

          if (index == 1) {
            setSessionsList(draft => {
              draft = newData;
              console.log('session history data after refresh', draft.length);
              return draft;
            });
          } else {
            setSessionsList(draft => {
              draft.push(...newData);
              console.log(
                'session history data after handlemore',
                draft.length,
              );
              return draft;
            });
          }
        }
      })
      .catch(error => {
        console.log('getSessions api error', error);
      });
    setRefreshing(false);
  };

  const onRefresh = async () => {
    flatListRef.current.scrollToOffset({ animated: true, offset: 0 });
    setRefreshing(true);
    setSessionsList([]); // Clear the current list
    setPageIndex(draft => {
      draft = 1; // Reset the page index to 1
      return draft;
    }); // Reset to the first page
    getSessions(1);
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
        ref={flatListRef}
        showsVerticalScrollIndicator={false}
        data={sessionsList}
        renderItem={({ item, index }) => renderTransactionView({ item, index })}
        keyExtractor={(item, index) => index.toString()} // Use a unique key for each item
        onEndReached={handleMore} // Load more data when the end is reached
        onEndReachedThreshold={1} // Trigger `handleMore` when 50% of the list is scrolled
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
    fontSize: 12,
    fontWeight: '500',
    color: Colors.gray800,
  },
});
