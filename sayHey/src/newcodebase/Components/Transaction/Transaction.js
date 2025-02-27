import { Dimensions, Image, StyleSheet, Text, View } from 'react-native';
import Colors from '../../Styles/Colors';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
const { width, height } = Dimensions.get('window');

export default Transaction = props => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <View style={styles.headerWrapper}>
        <Image
          source={
            props.type == 'credit'
              ? require('../../assets/creditIcon.png')
              : require('../../assets/debitIcon.png')
          }
          style={styles.typeIcon}
        />

        <View style={styles.dataWrapper}>
          <View style={styles.sessionDataWrapper}>
            <Text style={styles.nameText}>₹200</Text>
            <Text style={styles.dateTimeText}>12:30 PM</Text>
          </View>
          <View style={styles.durationWrapper}>
            <Text style={styles.durationText}>
              {props.type == 'credit'
                ? 'Wallet recharge'
                : '-- minute call with ----'}
            </Text>
          </View>
        </View>
      </View>
    </View>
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
