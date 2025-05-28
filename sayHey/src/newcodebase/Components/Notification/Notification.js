import { Dimensions, Image, StyleSheet, Text, View } from 'react-native';
import Colors from '../../Styles/Colors';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
const { width, height } = Dimensions.get('window');

export default Notification = props => {
  const navigation = useNavigation();
  // console.log('Notification type, data', props.data.type, props.data);
  return (
    <View style={styles.container}>
      <View style={styles.headerWrapper}>
        <Image
          source={
            props.data?.type == '1'
              ? require('../../assets/likeFilledIcon.png')
              : require('../../assets/commentFilledIcon.png')
          }
          style={styles.typeIcon}
        />

        <View style={styles.dataWrapper}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'flex-start',
              alignItems: 'flex-start',
            }}>
            {props.data?.userData.length > 0 &&
              props.data.userData.map((item, index) => {
                return (
                  <View>
                    {item.profilePhoto.length > 20 ? (
                      <Image
                        source={{
                          uri: item.profilePhoto,
                        }}
                        style={styles.avatar}
                      />
                    ) : (
                      <Image
                        source={{
                          uri: 'https://placehold.co/100x100/lightblue/lightblue.jpg',
                        }}
                        style={styles.avatar}
                      />
                    )}
                  </View>
                );
              })}
          </View>
          <View style={styles.detailsTextWrapper}>
            {/* {props.data?.userData.length > 0 &&
              props.data.userData.map((item, index) => {
                return (
                  <Text style={styles.nameText}>
                    {item.username}
                    {index < props.data.userData.length - 1 ? ', ' : ''}
                  </Text>
                );
              })} */}
            <Text style={styles.actionDetailText}>{props.data.message}</Text>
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
    padding: width * 0.08,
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
  typeIcon: { width: 24, height: 24 },

  dataWrapper: {
    marginLeft: 20,

    flex: 1,
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  avatarWrapper: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 5,
  },
  avatar: {
    width: 24,
    height: 24,
    backgroundColor: 'black',
    borderRadius: 20,
    marginRight: 10,
  },
  detailsTextWrapper: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginTop: 5,
    flexWrap: 'wrap',
  },
  nameText: {
    marginRight: 5,
    fontSize: 16,
    fontFamily: 'Nunito-Regular',
    fontWeight: '700',
    color: Colors.black,
  },
  actionDetailText: { fontSize: 16, fontWeight: '400', color: Colors.black },
});
