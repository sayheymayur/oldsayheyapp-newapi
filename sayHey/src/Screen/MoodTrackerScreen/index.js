import React, { useState, createRef, useEffect } from 'react';
import {
  TextInput,
  View,
  Text,
  ScrollView,
  Image,
  FlatList,
  TouchableOpacity,
  KeyboardAvoidingView,
} from 'react-native';

import ScreenAnalytics from '../../data/ScreenAnalytics';
import styles from './style';

const moodData = [
  {
    id: '1',
    title: 'week 1',
    date: '1st - 7th Feb 2023',
    moodper: 'better than 40% of our users',
    count: '08',
    colorCode: '#FDC50A',
  },
  {
    id: '2',
    title: 'week 2',
    date: '8th - 14th Feb 2023',
    moodper: 'better than 90% of our users',
    count: '13',
    colorCode: '#25A08B',
  },
  {
    id: '3',
    title: 'week 3',
    date: '15th - 21st Feb 2023',
    moodper: 'better than 10% of our users',
    count: '04',
    colorCode: '#EF4255',
  },
  {
    id: '4',
    title: 'week 4',
    date: '22nd - 28th Feb 2023',
    moodper: 'better than 90% of our users',
    count: '08',
    colorCode: '#FDC50A',
  },
  {
    id: '5',
    title: 'week 5',
    date: '1st - 7th Feb 2023',
    moodper: 'better than 40% of our users',
    count: '18',
    colorCode: '#EF4255',
  },
];

const MoodTrackerScreen = props => {
  useEffect(() => {
    ScreenAnalytics('MoodTrackerScreen');
  }, []);

  // Mood tracker Details Ui function
  const MoodTrackerDetailsUI = item => {
    const trackerData = item.item;

    return (
      <View style={styles.moodDetailsMainViewStyle}>
        <View style={styles.moodDetailsViewStyle}>
          <View style={{ flex: 1 }}>
            <Text
              style={styles.weekTitleTextStyle}
              numberOfLines={1}
              ellipsizeMode="tail">
              {trackerData.title}
            </Text>
            <Text
              style={styles.dateTitleTextStyle}
              numberOfLines={1}
              ellipsizeMode="tail">
              {trackerData.date}
            </Text>
            <Text
              style={styles.weekTitleTextStyle}
              numberOfLines={1}
              ellipsizeMode="tail">
              {trackerData.moodper}
            </Text>
          </View>

          <View>
            <Text
              style={[styles.countTextStyle, { color: trackerData.colorCode }]}
              numberOfLines={1}
              ellipsizeMode="tail">
              {trackerData.count}
            </Text>
          </View>
        </View>
      </View>
    );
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
              source={require('../../../assets/icons/ic_arrow_left.png')}
              resizeMode={'contain'}
            />
          </TouchableOpacity>

          <Text
            style={styles.titleTextStyle}
            numberOfLines={1}
            ellipsizeMode="tail"
            allowFontScaling={false}>
            Mood Tracker
          </Text>
        </View>
      </View>

      {/* UI View */}
      <View style={styles.uiViewStyle}>
        {/* Title UI View */}
        <View style={styles.yearsTitleViewStyle}>
          <View style={styles.titleViewStyle}>
            <Text
              style={styles.yearstitleTextStyle}
              numberOfLines={1}
              ellipsizeMode="tail"
              allowFontScaling={false}>
              February 2023
            </Text>
          </View>

          <View style={{ flexDirection: 'row' }}>
            <TouchableOpacity
              style={styles.preNextTouchableStyle}
              onPress={() => {}}>
              <Image
                style={styles.backImgStyle}
                source={require('../../../assets/icons/ic_prv_month_icon.png')}
                resizeMode={'contain'}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.preNextTouchableStyle}
              onPress={() => {}}>
              <Image
                style={styles.backImgStyle}
                source={require('../../../assets/icons/ic_next_month_icon.png')}
                resizeMode={'contain'}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* FlatList UI View */}
        <View style={styles.flViewStyle}>
          <FlatList
            data={moodData}
            renderItem={({ item }) => <MoodTrackerDetailsUI item={item} />}
            keyExtractor={item => item.id}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </View>
    </View>
  );
};
export default MoodTrackerScreen;
