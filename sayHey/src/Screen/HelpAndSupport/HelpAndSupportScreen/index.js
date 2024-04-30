import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from 'react-native';

import HelpAndSupportList from '../HelpAndSupportList';
import HelpEmptyUI from '../HelpEmptyUI';
import styles from '../style';

import { commonText, icons, images, screenName } from '../../../theme';

const callsListArray = [
  {
    id: 1,
    userimg: 'https://unsplash.com/photos/QXevDflbl8A',
    name: 'Kaushal Modi',
    lastmessage: null,
    timeStamp: '10:29',
    date: '03/06/2023, 02:12 AM',
    duration: '10:29',
    time: '',
    inOutIcon: icons.icMissCalls,
    seassion: 'Chat seassion',
    earnWallet: '+99',
  },

  {
    id: 2,
    userimg: 'https://unsplash.com/photos/QXevDflbl8A',
    name: 'Kaushal Modi',
    lastmessage: null,
    timeStamp: '10:09',
    date: '03/06/2023, 02:12 AM',
    duration: '10:29',
    time: '',
    inOutIcon: icons.icIncomingCalls,
    seassion: 'Chat seassion',
    earnWallet: '+99',
  },
  {
    id: 3,
    userimg: 'https://unsplash.com/photos/QXevDflbl8A',
    name: 'Kaushal Modi',
    lastmessage: null,
    timeStamp: '01:29',
    date: '03/06/2023, 02:12 AM',
    duration: '10:29',
    time: '',
    inOutIcon: icons.icMissCalls,
    seassion: 'Call seassion',
    earnWallet: '+99',
  },
  {
    id: 4,
    userimg: 'https://unsplash.com/photos/QXevDflbl8A',
    name: 'Kaushal Modi',
    lastmessage: null,
    timeStamp: '00:20',
    date: '03/06/2023, 02:12 AM',
    duration: '10:29',
    time: '',
    inOutIcon: icons.icIncomingCalls,
    seassion: 'Call seassion',
    earnWallet: '+99',
  },
  {
    id: 5,
    userimg: 'https://unsplash.com/photos/QXevDflbl8A',
    name: 'Kaushal Modi',
    lastmessage: null,
    timeStamp: '00:23',
    date: '03/06/2023, 02:12 AM',
    duration: '10:29',
    time: '',
    inOutIcon: icons.icMissCalls,
    seassion: 'Chat seassion',
    earnWallet: '+99',
  },

  {
    id: 6,
    userimg: 'https://unsplash.com/photos/QXevDflbl8A',
    name: 'Kaushal Modi',
    lastmessage: null,
    timeStamp: '00:10',
    date: '03/06/2023, 02:12 AM',
    duration: '10:29',
    time: '',
    inOutIcon: icons.icIncomingCalls,
    seassion: 'Call seassion',
    earnWallet: '+99',
  },

  {
    id: 7,
    userimg: 'https://unsplash.com/photos/QXevDflbl8A',
    name: 'Kaushal Modi',
    lastmessage: null,
    timeStamp: '00:18',
    date: '03/06/2023, 02:12 AM',
    duration: '10:29',
    time: '',
    inOutIcon: icons.icMissCalls,
    seassion: 'Chat seassion',
    earnWallet: '+99',
  },
  {
    id: 8,
    userimg: 'https://unsplash.com/photos/QXevDflbl8A',
    name: 'Kaushal Modi',
    lastmessage: null,
    timeStamp: '00:20',
    date: '03/06/2023, 02:12 AM',
    duration: '10:29',
    time: '',
    inOutIcon: icons.icIncomingCalls,
    seassion: 'Call seassion',
    earnWallet: '+99',
  },
  {
    id: 9,
    userimg: 'https://unsplash.com/photos/QXevDflbl8A',
    name: 'Kaushal Modi',
    lastmessage: null,
    timeStamp: '00:18',
    date: '03/06/2023, 02:12 AM',
    duration: '10:29',
    time: '',
    inOutIcon: icons.icMissCalls,
    seassion: 'Chat seassion',
    earnWallet: '+99',
  },
  {
    id: 10,
    userimg: 'https://unsplash.com/photos/QXevDflbl8A',
    name: 'Kaushal Modi',
    lastmessage: null,
    timeStamp: '00:20',
    date: '03/06/2023, 02:12 AM',
    duration: '10:29',
    time: '',
    inOutIcon: icons.icIncomingCalls,
    seassion: 'Call seassion',
    earnWallet: '+99',
  },
];

const HelpAndSupportScreen = props => {
  useEffect(() => {}, []);

  const OnClickAddHelp = () => {
    props.navigation.navigate(screenName.AddHelpAndSupportScreen);
  };

  return (
    <View style={styles.mainViewStyle}>
      {/* Header UI View */}
      <View style={styles.headerViewMainStyle}>
        <View style={styles.headerViewStyle}>
          <TouchableOpacity
            style={styles.btnBackTouchableStyle}
            onPress={() => {
              props.navigation.goBack();
            }}>
            <Image
              style={styles.backImgStyle}
              source={icons.ic_arrow_left}
              resizeMode={'contain'}
            />
          </TouchableOpacity>

          <Text
            style={styles.titleTextStyle}
            numberOfLines={1}
            ellipsizeMode="tail"
            allowFontScaling={false}>
            {commonText.helpSupport}
          </Text>
        </View>
      </View>

      {/* UI View */}
      <View style={styles.uiViewStyle}>
        {/* FlatList UI View */}
        <View style={styles.flViewStyle}>
          {callsListArray == null || '' ? (
            HelpEmptyUI()
          ) : (
            <FlatList
              data={callsListArray}
              renderItem={({ item }) => (
                <HelpAndSupportList historyData={item} />
              )}
              // ListEmptyComponent={RenderEmptyDataUI}
              keyExtractor={item => item.id}
              showsVerticalScrollIndicator={false}
              style={{ paddingHorizontal: '3%' }}
            />
          )}

          {/**/}
        </View>
        <View style={styles.btnAddViewStyle}>
          <TouchableOpacity
            style={styles.btnAddStyle}
            onPress={() => {
              OnClickAddHelp();
            }}>
            <Image
              source={icons.icPlus}
              style={styles.icAddStyle}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default HelpAndSupportScreen;
