import { StyleSheet, View } from 'react-native';
import Notification from '../Notification/Notification';

export default NotificationsList = props => {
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
