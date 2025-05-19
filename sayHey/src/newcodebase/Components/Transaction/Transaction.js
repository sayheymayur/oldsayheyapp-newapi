import {
  Dimensions,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Colors from '../../Styles/Colors';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import moment from 'moment';
import TransactionInfoPopup from '../TransactionInfoPopup/TransactionInfoPopup';
const { width, height } = Dimensions.get('window');

export default Transaction = props => {
  const navigation = useNavigation();
  const [showTransactionInfoPopup, setShowTransactionInfoPopup] =
    useState(false);

  convertDate = chatDateTime => {
    var msDiff = moment(chatDateTime).fromNow();
    return msDiff;
  };

  const convertTimeDiff = timeDiff => {
    const [hours, minutes, seconds] = timeDiff.split(':').map(Number); // Split and convert to numbers
    const totalMinutes = hours * 60 + minutes; // Convert hours to minutes and add to minutes
    return `${totalMinutes}m ${seconds}s`; // Format as "Xm Ys"
  };

  return (
    <Pressable
      onPress={() => setShowTransactionInfoPopup(true)}
      style={styles.container}>
      {showTransactionInfoPopup && (
        <TransactionInfoPopup
          data={props.data}
          closePopup={() => setShowTransactionInfoPopup(false)}
        />
      )}
      <View style={styles.headerWrapper}>
        <Image
          source={
            props.data.isCredit
              ? require('../../assets/creditIcon.png')
              : props.data.isDebit
              ? require('../../assets/debitIcon.png')
              : require('../../assets/debitIcon.png')
          }
          style={styles.typeIcon}
        />

        <View style={styles.dataWrapper}>
          <View style={styles.sessionDataWrapper}>
            <Text style={styles.nameText}>₹{props.data.amount}</Text>
            <Text style={styles.dateTimeText}>
              {convertDate(props.data.createdDateTime)}
            </Text>
          </View>
          <View style={styles.durationWrapper}>
            {props.data.isCredit && (
              <Text style={styles.durationText}>{props.data.description}</Text>
            )}
            {props.data.description == 'User listener Audio Call' && (
              <Text style={styles.durationText}>
                {convertTimeDiff(props.data.timeDiff)}&nbsp;call with&nbsp;
                {props.data.fullName}
              </Text>
            )}
          </View>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',

    paddingVertical: width * 0.06,
    borderBottomWidth: 1,
    borderBottomColor: '#ADADAD59',
  },
  headerWrapper: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  typeIcon: { width: 16, height: 16 },

  dataWrapper: {
    marginLeft: 20,

    flex: 1,
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  sessionDataWrapper: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 5,
  },
  durationWrapper: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginTop: 5,
  },
  nameText: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.gray800,
  },
  dateTimeText: {
    fontSize: 14,
    fontWeight: '400',
    color: Colors.gray700,
  },
  durationText: { fontSize: 14, fontWeight: '400', color: '#71717A' },
});
