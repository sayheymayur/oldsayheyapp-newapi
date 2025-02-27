import { Dimensions, StyleSheet, Text, View } from 'react-native';
import SessionDetails from '../SessionDetails/SessionDetails';
import Colors from '../../Styles/Colors';
import Transaction from '../Transaction/Transaction';
const { width, height } = Dimensions.get('window');

export default TransactionList = props => {
  return (
    <View style={styles.container}>
      <View style={{ width: '100%', marginTop: 20 }}>
        <Text style={styles.dateText}>Today</Text>
      </View>
      <Transaction type="credit" />
      <View style={{ width: '100%', marginTop: 20 }}>
        <Text style={styles.dateText}>Yesterday</Text>
      </View>
      <Transaction type="debit" />
      <Transaction type="credit" />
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
