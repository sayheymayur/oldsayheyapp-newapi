import {
  FlatList,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import Notification from '../Notification/Notification';
import { useEffect, useRef } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { BaseUrl } from '../../Api/Url';
import { useImmer } from 'use-immer';

export default NotificationsList = props => {
  const flatListRef = useRef();

  const [notificationsList, setNotificationsList] = useImmer([]);
  const [pageIndex, setPageIndex] = useImmer(1);
  const [refreshing, setRefreshing] = useImmer(false);
  const [
    onEndReachedCalledDuringMomentum,
    setOnEndReachedCalledDuringMomentum,
  ] = useImmer(false);

  useEffect(() => {
    getNotifications(1);
  }, []);

  useEffect(() => {
    if (pageIndex > 1) {
      getNotifications(pageIndex);
    }
  }, [pageIndex]);

  const getNotifications = async index => {
    let userToken = await AsyncStorage.getItem('accessToken');

    await axios
      .get(
        `${BaseUrl}sayhey/getCommunityNotification/?pageIndex=${index}&pageSize=${20}`,
        {
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${userToken}`,
          },
        },
      )
      .then(res => {
        if (res.data.success === true) {
          console.log(
            'getNotifications api response',
            res.data.data.length,
            index,
          );
          const newData = res.data.data;
          if (index == 1) {
            setNotificationsList(draft => {
              draft = newData;
              console.log('notification data after refresh', draft.length);
              return draft;
            });
          } else {
            setNotificationsList(draft => {
              draft.push(...newData);
              console.log('notification data after handlemore', draft.length);
              return draft;
            });
          }
        }
      })
      .catch(error => {
        console.log('getNotifications api error ', error);
      });
    setRefreshing(false);
  };

  // const onRefresh = async () => {
  //   setRefreshing(true);
  //   setNotificationsList([]); // Clear the current list
  //   setPageIndex(1); // Reset to the first page
  //   getNotifications(1);
  //   setRefreshing(false);
  // };

  const onRefresh = async () => {
    flatListRef.current.scrollToOffset({ animated: true, offset: 0 });
    console.log('onRefresh called');
    setRefreshing(true);
    setNotificationsList([]); // Clear the current list
    setPageIndex(draft => {
      draft = 1; // Reset the page index to 1
      return draft;
    }); // Reset to the first page
    getNotifications(1);
  };

  const handleMore = async () => {
    if (!onEndReachedCalledDuringMomentum) {
      setOnEndReachedCalledDuringMomentum(true); // Set the flag to true
      setPageIndex(draft => draft + 1);
    }
  };

  const renderNotificationView = ({ item, index }) => {
    return <Notification key={index} refresh={() => onRefresh()} data={item} />;
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        showsVerticalScrollIndicator={false}
        data={notificationsList}
        renderItem={({ item, index }) =>
          renderNotificationView({ item, index })
        }
        keyExtractor={(item, index) => index.toString()} // Use a unique key for each item
        onEndReached={handleMore} // Load more data when the end is reached
        onEndReachedThreshold={1} // Trigger `handleMore` when 50% of the list is scrolled
        onMomentumScrollBegin={() => setOnEndReachedCalledDuringMomentum(false)} // Reset the flag
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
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
});
