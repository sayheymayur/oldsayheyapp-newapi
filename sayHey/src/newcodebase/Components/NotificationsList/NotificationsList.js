import {
  FlatList,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import Notification from '../Notification/Notification';
import { useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { BaseUrl } from '../../Api/Url';
import { useImmer } from 'use-immer';

export default NotificationsList = props => {
  const [notificationsList, setNotificationsList] = useImmer([
    { type: 'like' },
    { type: 'comment' },
  ]);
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
        `${BaseUrl}sayhey/getCommunityNotification/?pageIndex=${1}&pageSize=${20}`,
        {
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${userToken}`,
          },
        },
      )
      .then(res => {
        if (res.data.success === true) {
          console.log('getNotifications api response', res.data);
        }
      })
      .catch(error => {
        console.log('getNotifications api error ', error);
      });
  };

  const onRefresh = async () => {
    setRefreshing(true);
    setNotificationsList([]); // Clear the current list
    setPageIndex(1); // Reset to the first page
    getNotifications(1);
    setRefreshing(false);
  };

  const handleMore = async () => {
    if (!onEndReachedCalledDuringMomentum) {
      setOnEndReachedCalledDuringMomentum(true); // Set the flag to true
      setPageIndex(draft => draft + 1);
    }
  };

  const renderNotificationView = ({ item, index }) => {
    return <Notification type="like" refresh={() => onRefresh()} data={item} />;
  };

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.container}>
      <FlatList
        showsVerticalScrollIndicator={false}
        data={notificationsList}
        renderItem={({ item, index }) =>
          renderNotificationView({ item, index })
        }
        keyExtractor={(item, index) => index.toString()} // Use a unique key for each item
        onEndReached={handleMore} // Load more data when the end is reached
        onEndReachedThreshold={0.8} // Trigger `handleMore` when 50% of the list is scrolled
        onMomentumScrollBegin={() => setOnEndReachedCalledDuringMomentum(false)} // Reset the flag
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'column',
    alignItems: 'center',
  },
});
