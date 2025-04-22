import { StyleSheet, View } from 'react-native';
import Notification from '../Notification/Notification';
import { useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { BaseUrl } from '../../Api/Url';

export default NotificationsList = props => {
  useEffect(() => {
    getNotifications();
  }, []);

  const getNotifications = async () => {
    let userToken = await AsyncStorage.getItem('accessToken');

    await axios
      .get(`${BaseUrl}sayhey/getNotificationsByUserId`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${userToken}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          console.log('getNotifications api response', res.data);
        }
      })
      .catch(error => {
        console.log('getNotifications api error ', error);
      });
  };
  return (
    <View style={styles.container}>
      <Notification type="like" />
      <Notification type="comment" />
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
