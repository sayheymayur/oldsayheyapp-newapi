import 'react-native-gesture-handler';
import React from 'react';
import {
  View,
  ImageBackground,
  Platform,
  Text,
  Image,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  Dimensions,
  BackHandler,
  StatusBar,
  ScrollView,
  FlatList,
  TextInput,
  ToastAndroid,
  AlertIOS,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { MaterialIndicator } from 'react-native-indicators';
// import RNSpeedometer from 'react-native-speedometer';
import Moment from 'moment';
import { Calendar, LocaleConfig } from 'react-native-calendars';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import common from '../../data/common';
import ProgressDialog from '../../component/progress_dialog';
import styles from './style';

import CommonHeader from '../../component/common/CommonHeader';

const { width, height } = Dimensions.get('window');
const screenWidth = Dimensions.get('screen').width;

LocaleConfig.locales['en'] = {
  monthNames: [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ],
  monthNamesShort: [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ],
  dayNames: [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thusday',
    'Friday',
    'Saturday',
  ],
  dayNamesShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  today: 'sayHey',
};
LocaleConfig.defaultLocale = 'en';

const nth = function (d) {
  if (d > 3 && d < 21) return 'th';
  switch (d % 10) {
    case 1:
      return 'st';
    case 2:
      return 'nd';
    case 3:
      return 'rd';
    default:
      return 'th';
  }
};

export default class JournalDashboard extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      showAlert: false,
      sessionId: '',
      profilePhoto: '',
      todayDate: '',
      month: '',
      year: '',
      journalList: [],
      tempJournalList: [],
      markedDates: '',
      isSetTodayMood: false,
      selectedMonthYear: '',
      selectedMoodName: '',
      selectedMoodDescription: '',

      meterValue: 20,
    };
    this.back_Button_Press = this.back_Button_Press.bind(this);
  }

  componentDidMount() {
    ScreenAnalytics('JournalDashboard');

    BackHandler.addEventListener('hardwareBackPress', this.back_Button_Press);
    var month = new Date().getMonth() + 1;
    var todayDate = new Date().getDate();
    var year = new Date().getFullYear();
    var selectedMonthYear = new Date();
    AsyncStorage.getItem('accessToken').then(session => {
      AsyncStorage.getItem('profilePhoto').then(profilePhoto => {
        this.setState({
          sessionId: session,
          profilePhoto: profilePhoto,
          month: month,
          year: year,
          todayDate: todayDate,
          selectedMonthYear:
            Moment(selectedMonthYear).format('MMM YYYY hh:mm A'),
        });
        this.getJounralList(session, month, year);
      });
    });

    this._unsubscribe = this.props.navigation.addListener('focus', () => {
      this.getJounralList(
        this.state.sessionId,
        this.state.month,
        this.state.year,
      );
    });
  }

  showAlert = () => {
    this.setState({
      showAlert: true,
    });
  };

  hideAlert = () => {
    this.setState({
      showAlert: false,
    });
  };

  componentWillUnmount() {
    BackHandler.removeEventListener(
      'hardwareBackPress',
      this.back_Button_Press,
    );

    this._unsubscribe();
  }

  componentDidCatch() {}

  back_Button_Press = () => {
    // this.props.navigation.goBack();
    BackHandler.exitApp();
    return true;
  };

  notifyMessage(msg) {
    if (Platform.OS === 'android') {
      ToastAndroid.show(msg, ToastAndroid.LONG, ToastAndroid.BOTTOM);
    } else {
      // AlertIOS.alert(msg);
    }
  }

  getJounralList(session, month, year) {
    this.showAlert();
    axios
      .get(`${common.getURL()}sayhey/getUserJournalList/${month}/${year}`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${session}`,
        },
      })
      .then(res => {
        let markedDates = {};
        let setDate = {};
        let selectedMoodName = '',
          selectedMoodDescription = '',
          tempJournalList = [];
        let isSetTodayMood = false;
        if (res.data.success === true) {
          res.data.data.forEach((items, index) => {
            let date = items.createdDateTime;
            let today = new Date();
            if (
              Moment(date).format('YYYY-MM-DD') ===
              Moment(today).format('YYYY-MM-DD')
            ) {
              isSetTodayMood = true;
              selectedMoodName = items.moodName;
              selectedMoodDescription = items.journalDescription;
              tempJournalList.push({
                createdDateTime: items.createdDateTime,
                imageName: items.imageName,
                journalDescription: items.journalDescription,
                journalId: items.journalId,
                moodId: items.moodId,
                moodName: items.moodName,
              });
            }
            markedDates[Moment(date).format('YYYY-MM-DD')] = {
              selected: true,
              marked: true,
              selectedColor: '#2E1730',
            };
            // '2023-03-02': { selected: true, marked: true, selectedColor: '#2E1730' },
          });
          this.setState({
            journalList: res.data.data,
            tempJournalList: tempJournalList,
            showAlert: false,
            isSetTodayMood: isSetTodayMood,
            markedDates: markedDates,
            selectedMoodName: selectedMoodName,
            selectedMoodDescription: selectedMoodDescription,
          });
        }
      })
      .catch(err => {
        // setTimeout(() => { this.hideAlert(); }, 1000);
      });
  }

  changeMonthJounralList(session, month) {
    this.showAlert();
    axios
      .get(
        `${common.getURL()}sayhey/getUserJournalList/${month.month}/${
          month.year
        }`,
        {
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${session}`,
          },
        },
      )
      .then(res => {
        let markedDates = {};
        let setDate = {};
        let selectedMoodName = '',
          selectedMoodDescription = '',
          tempJournalList = [];
        let isSetTodayMood = false;
        if (res.data.success === true) {
          res.data.data.forEach((items, index) => {
            let date = items.createdDateTime;
            let today = new Date();
            if (
              Moment(date).format('YYYY-MM-DD') ===
              Moment(today).format('YYYY-MM-DD')
            ) {
              isSetTodayMood = true;
              selectedMoodName = items.moodName;
              selectedMoodDescription = items.journalDescription;
              tempJournalList.push({
                createdDateTime: items.createdDateTime,
                imageName: items.imageName,
                journalDescription: items.journalDescription,
                journalId: items.journalId,
                moodId: items.moodId,
                moodName: items.moodName,
              });
            }
            markedDates[Moment(date).format('YYYY-MM-DD')] = {
              selected: true,
              marked: true,
              selectedColor: '#2E1730',
            };
            // '2023-03-02': { selected: true, marked: true, selectedColor: '#2E1730' },
          });
          this.setState({
            journalList: res.data.data,
            showAlert: false,
            tempJournalList: tempJournalList,
            isSetTodayMood: isSetTodayMood,
            markedDates: markedDates,
            selectedMoodName: selectedMoodName,
            selectedMoodDescription: selectedMoodDescription,
            month: month.month,
            todayDate: month.day,
            selectedMonthYear: Moment(month.dateString).format(
              'MMM YYYY hh:mm A',
            ),
          });
        }
      })
      .catch(err => {
        // setTimeout(() => { this.hideAlert(); }, 1000);
      });
  }

  _renderArrow = direction => {
    if (direction === 'left') {
      return (
        <Image
          style={styles.backImageTag}
          source={require('../../../assets/icons/ic_prv_month_icon.png')}
          resizeMode={'contain'}
        />
      );
    } else {
      return (
        <Image
          style={styles.backImageTag}
          source={require('../../../assets/icons/ic_next_month_icon.png')}
          resizeMode={'contain'}
        />
      );
    }
  };

  renderJournal = ({ item, index }) => (
    <View style={styles.listDataCardView}>
      <Text
        style={styles.fullDateText}
        numberOfLines={1}
        ellipsizeMode="tail"
        allowFontScaling={false}>
        {this.state.todayDate}
        {nth(this.state.todayDate) +
          ' ' +
          Moment(item.createdDateTime).format('MMM YYYY hh:mm A')}
      </Text>
      <View style={{ flexDirection: 'row', marginTop: 10, marginBottom: 10 }}>
        <Text
          style={styles.moodTitleText}
          numberOfLines={1}
          ellipsizeMode="tail"
          allowFontScaling={false}>
          MOOD:
        </Text>
        <Text
          style={styles.moodNameText}
          ellipsizeMode="tail"
          allowFontScaling={false}>
          {item.moodName === '' ? 'you didn’t journal' : item.moodName}
        </Text>
      </View>
      <Text
        style={styles.moodDesText}
        ellipsizeMode="tail"
        allowFontScaling={false}>
        {item.journalDescription === '' ? ';(' : item.journalDescription}
      </Text>
    </View>
  );

  filterMoodDate(day) {
    let selectedMoodName = '',
      selectedMoodDescription = '',
      tempJournalList = [];
    this.state.journalList.forEach((items, index) => {
      let date = items.createdDateTime;
      if (Moment(date).format('DD') === Moment(day.dateString).format('DD')) {
        selectedMoodName = items.moodName;
        selectedMoodDescription = items.journalDescription;
        tempJournalList.push({
          createdDateTime: items.createdDateTime,
          imageName: items.imageName,
          journalDescription: items.journalDescription,
          journalId: items.journalId,
          moodId: items.moodId,
          moodName: items.moodName,
        });
      }
    });
    this.setState({
      month: day.month,
      todayDate: day.day,
      tempJournalList: tempJournalList,
      selectedMonthYear: Moment(day.dateString).format('MMM YYYY hh:mm A'),
      selectedMoodName: selectedMoodName,
      selectedMoodDescription: selectedMoodDescription,
    });
  }

  getDaysInCurrentMonth(month) {
    const date = new Date();
    return new Date(date.getFullYear(), month, 0).getDate();
  }

  render() {
    let currentMonth = new Date().getMonth() + 1;
    let today = new Date();
    const {
      month,
      year,
      markedDates,
      journalList,
      isSetTodayMood,
      todayDate,
      selectedMonthYear,
      selectedMoodName,
      selectedMoodDescription,
      tempJournalList,
      meterValue,
    } = this.state;
    const result = this.getDaysInCurrentMonth(month);
    return (
      <SafeAreaView style={styles.safeAreaViewConainer}>
        <StatusBar backgroundColor={'#2E1730'} />
        {/* <View style={styles.detailHeaderRowView}>
          <TouchableOpacity
            style={styles.openCloseDrawerButton}
            onPress={() => {
              this.back_Button_Press();
            }}>
            <Image
              style={styles.backImageTag}
              source={require('../../../assets/icons/ic_arrow_left.png')}
              resizeMode={'contain'}
            />
          </TouchableOpacity>
          <Text
            style={styles.detailTitleText}
            numberOfLines={1}
            ellipsizeMode="tail"
            allowFontScaling={false}>
            Journal
          </Text>
        </View> */}
        <CommonHeader />
        <View style={styles.userRegisterCardView}>
          <ScrollView>
            <View style={styles.mainCardView}>
              <Text
                style={styles.cardHowDayText}
                numberOfLines={1}
                ellipsizeMode="tail"
                allowFontScaling={false}>
                How was your day?
              </Text>
              <Text
                style={styles.cardHowDaySubText}
                ellipsizeMode="tail"
                allowFontScaling={false}>
                We've created this safe space for you to reflect on your day.
                Take a deep breath, let your thoughts flow
              </Text>

              <View style={styles.cardStartButtonViewStyle}>
                <TouchableOpacity
                  style={styles.cardStartButton}
                  activeOpacity={0.7}
                  onPress={() => {
                    {
                      // !isSetTodayMood &&
                      this.props.navigation.navigate('UserMoodList');
                    }
                  }}>
                  <Text
                    style={styles.cardStartReflectingText}
                    numberOfLines={1}
                    ellipsizeMode="tail"
                    allowFontScaling={false}>
                    Start Reflecting
                  </Text>

                  <View style={styles.nextImageStartViewStyle}>
                    <Image
                      style={styles.nextImageStart}
                      source={require('../../../assets/icons/ic_journal_next.png')}
                      resizeMode={'contain'}
                    />
                  </View>
                </TouchableOpacity>
              </View>
            </View>

            {/* Mood Tracker Chart  */}
            {/*   <View style={styles.chatViewStyle}>

                            <View style={styles.moodDaysViewStyle}>

                                <TouchableOpacity style={styles.trackBtnTouchableStyle}
                                    onPress={() => { this.props.navigation.navigate('MoodTrackerScreen') }}>

                                    <Text style={styles.moodDaysTitleTextStyle} numberOfLines={1} ellipsizeMode='tail' allowFontScaling={false}>MOOD IN LAST 7 DAYS</Text>



                                    <Text style={styles.trackTitleTextStyle} numberOfLines={1} ellipsizeMode='tail' allowFontScaling={false}>Track {">"}</Text>
                                </TouchableOpacity>


                            </View>
                            <RNSpeedometer
                                value={meterValue}
                                //value for Speedometer
                                size={screenWidth / 1.29}
                                //Size of Speedometer
                                minValue={0}
                                //Min value for Speedometer
                                maxValue={100}
                                //Max value for Speedometer
                                allowedDecimals={0}
                                //Decimals value allowed or not
                                innerCircleStyle={{backgroundColor:"#EEEEEE"}}
                                //labelWrapperStyle={{backgroundColor:"#000",}}
                                labelStyle={[styles.moodCountTextStyle,{marginTop:-10}]}
                                labelNoteStyle={[styles.moodDaysTitleTextStyle,{marginTop:-5}]}
                                //labelWrapperStyle={{marginTop:-50}}

                                labels={[
                                    {
                                        name: 'better than 20%',
                                        labelColor: '#D93551',
                                        activeBarColor: '#D93551',
                                    },
                                    {
                                        name: 'better than 40%',
                                        labelColor: '#FA704E',
                                        activeBarColor: '#FA704E',
                                    },
                                    {
                                        name: 'better than 60%',
                                        labelColor: '#FDC50A',
                                        activeBarColor: '#FDC50A',
                                    },
                                    {
                                        name: 'better than 80%',
                                        labelColor: '#25A08B',
                                        activeBarColor: '#25A08B',
                                    },
                                    {
                                        name: 'better than 90%',
                                        labelColor: '#34C177',
                                        activeBarColor: '#34C177',
                                    },
                                ]}
                      
                            />
                        </View> */}

            <View style={styles.dataCardRowView}>
              <Text
                style={styles.mounthlyJournalTitleText}
                numberOfLines={1}
                ellipsizeMode="tail"
                allowFontScaling={false}>
                Monthly Streak
              </Text>
              <View style={styles.jouralCountRowView}>
                <Text
                  style={styles.mounthlyJournalCountText}
                  numberOfLines={1}
                  ellipsizeMode="tail"
                  allowFontScaling={false}>
                  {journalList.length}/
                </Text>
                <Text
                  style={styles.mounthlyJournalMaxText}
                  numberOfLines={1}
                  ellipsizeMode="tail"
                  allowFontScaling={false}>
                  {result}
                </Text>
              </View>
            </View>
            {/* <Text style={styles.trackerText}
                            numberOfLines={1} ellipsizeMode='tail' allowFontScaling={false}>TRACKER</Text> */}
            <Calendar
              style={styles.calendarStyle}
              theme={styles.calendarTheme}
              markedDates={markedDates}
              markingType={'multi-period'}
              // Initially visible month. Default = now
              initialDate={Moment(today).format('YYYY-MM-DD')}
              maxDate={Moment(today).format('YYYY-MM-DD')}
              // Minimum date that can be selected, dates before minDate will be grayed out. Default = undefined
              // Handler which gets executed on day press. Default = undefined
              onDayPress={day => {
                this.filterMoodDate(day);
              }}
              // Handler which gets executed on day long press. Default = undefined
              onDayLongPress={day => {}}
              // Month format in calendar title. Formatting values: http://arshaw.com/xdate/#Formatting
              monthFormat={'MMM yyyy'}
              // Handler which gets executed when visible month changes in calendar. Default = undefined
              onMonthChange={month => {
                this.changeMonthJounralList(this.state.sessionId, month);
              }}
              // Hide month navigation arrows. Default = false
              // hideArrows={true}
              // Replace default arrows with custom ones (direction can be 'left' or 'right')
              renderArrow={this._renderArrow}
              // Do not show days of other months in month page. Default = false
              hideExtraDays={false}
              // If hideArrows = false and hideExtraDays = false do not switch month when tapping on greyed out
              // day from another month that is visible in calendar page. Default = false
              disableMonthChange={false}
              // If firstDay=1 week starts from Monday. Note that dayNames and dayNamesShort should still start from Sunday
              firstDay={1}
              // Hide day names. Default = false
              hideDayNames={false}
              // Show week numbers to the left. Default = false
              showWeekNumbers={false}
              // Handler which gets executed when press arrow icon left. It receive a callback can go back month
              onPressArrowLeft={subtractMonth => subtractMonth()}
              // Handler which gets executed when press arrow icon right. It receive a callback can go next month
              onPressArrowRight={addMonth => addMonth()}
              // Disable left arrow. Default = false
              disableArrowLeft={false}
              // Disable right arrow. Default = false
              disableArrowRight={
                currentMonth.toString() === this.state.month.toString()
                  ? true
                  : false
              }
              // Disable all touch events for disabled days. can be override with disableTouchEvent in markedDates
              disableAllTouchEventsForDisabledDays={false}
              // Replace default month and year title with custom one. the function receive a date as parameter
              // renderHeader={date => {
              //     /*Return JSX*/
              //     return <Text style={styles.monthNameText}
              //         numberOfLines={1} ellipsizeMode='tail' allowFontScaling={false}>Journal</Text>
              // }}
              // Enable the option to swipe between months. Default = false
              enableSwipeMonths={true}
            />
            <FlatList
              data={tempJournalList}
              renderItem={this.renderJournal}
              keyExtractor={item => `${item.journalId} `}
              showsHorizontalScrollIndicator={false}
              windowSize={10}
              horizontal
              scrollEventThrottle={16}
              removeClippedSubviews={true}
              maxToRenderPerBatch={10}
              ListEmptyComponent={
                <View style={styles.dataCardView}>
                  <Text
                    style={styles.fullDateText}
                    numberOfLines={1}
                    ellipsizeMode="tail"
                    allowFontScaling={false}>
                    {todayDate}
                    {nth(todayDate) + ' ' + selectedMonthYear}
                  </Text>
                  <View
                    style={{
                      flexDirection: 'row',
                      marginTop: 10,
                      marginBottom: 10,
                    }}>
                    <Text
                      style={styles.moodTitleText}
                      numberOfLines={1}
                      ellipsizeMode="tail"
                      allowFontScaling={false}>
                      MOOD:
                    </Text>
                    <Text
                      style={styles.moodNameText}
                      ellipsizeMode="tail"
                      allowFontScaling={false}>
                      {'you didn’t journal'}
                    </Text>
                  </View>
                  <Text
                    style={styles.moodDesText}
                    ellipsizeMode="tail"
                    allowFontScaling={false}>
                    {';('}
                  </Text>
                </View>
              }
              updateCellsBatchingPeriod={100}
              style={styles.flatlistView}
            />
          </ScrollView>
        </View>
      </SafeAreaView>
    );
  }
}
