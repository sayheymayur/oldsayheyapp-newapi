import { StyleSheet, Text, View } from 'react-native';
import SessionDetails from '../SessionDetails/SessionDetails';
import Colors from '../../Styles/Colors';

export default SessionHistoryList = props => {
  return (
    <View style={styles.container}>
      <View style={{ width: '100%', marginTop: 20 }}>
        <Text style={styles.dateText}>Today</Text>
      </View>
      <SessionDetails type="call" />
      <View style={{ width: '100%', marginTop: 20 }}>
        <Text style={styles.dateText}>Yesterday</Text>
      </View>
      <SessionDetails type="chat" />
      <SessionDetails type="call" />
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
