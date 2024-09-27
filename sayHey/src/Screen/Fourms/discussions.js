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
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import common from '../../data/common';
import ProgressDialog from '../../component/progress_dialog';
import styles from './style';
import Footer from '../../component/footer';

const { width, height } = Dimensions.get('window');

export default class Discussion extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      showAlert: false,
      sessionId: '',
      categoryDataList: [],
      subCategoryList: [],
      profilePhoto: '',
      notificationList: [],
      notificationCount: 0,
    };
    this.back_Button_Press = this.back_Button_Press.bind(this);
  }

  componentDidMount() {
    ScreenAnalytics('DiscussionList');

    BackHandler.addEventListener('hardwareBackPress', this.back_Button_Press);
    AsyncStorage.getItem('accessToken').then(session => {
      AsyncStorage.getItem('profilePhoto').then(profilePhoto => {
        this.setState({
          sessionId: session,
          profilePhoto: profilePhoto,
        });
        this.GetSaveCategoryByUser(session);
        this.getSubCategoryList(session);
      });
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
  }

  back_Button_Press = () => {
    this.props.navigation.replace('SayHey');
    return true;
  };

  GetSaveCategoryByUser(session) {
    // this.showAlert();
    axios
      .get(`${common.getURL()}sayhey/getSaveCategoryByUser`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${session}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          let catData = res.data.data.replace(/['"]+/g, '');
          this.getCategoryList(session, catData);
          // setTimeout(() => { this.hideAlert(); }, 1000);
        }
      })
      .catch(err => {
        // setTimeout(() => { this.hideAlert(); }, 1000);
        Alert.alert(
          'Error',
          err.response.data.message,
          [{ text: 'OK', onPress: () => null }],
          { cancelable: false },
        );
      });
  }

  getCategoryList(session, categoryData) {
    // this.showAlert();
    axios
      .get(`${common.getURL()}sayhey/getCategoryList`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${session}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          let catData = categoryData.toString().split(',');
          let categoryDataList = [];
          for (let i = 0; i < catData.length; i++) {
            res.data.data.forEach((items, index) => {
              if (items.categoryId === parseInt(catData[i])) {
                categoryDataList.push({
                  categoryDesc: items.categoryDesc,
                  categoryId: items.categoryId,
                  categoryImage: items.categoryImage,
                  categoryName: items.categoryName,
                  lastUpdatedDateTime: items.lastUpdatedDateTime,
                  status: items.status,
                  tags: items.tags,
                  isSelected: false,
                });
              }
            });
          }
          this.setState({
            categoryDataList: categoryDataList,
          });
          this.getNotificationList(session);
          // setTimeout(() => { this.hideAlert(); }, 1000);
        }
      })
      .catch(err => {
        Alert.alert(
          'Error',
          err.response.data.message,
          [{ text: 'OK', onPress: () => null }],
          { cancelable: false },
        );
      });
  }

  getNotificationList(session) {
    // this.showAlert();
    axios
      .get(`${common.getURL()}sayhey/getNotificationList`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${session}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          this.setState({
            // showAlert: false,
            notificationList: res.data.data,
            notificationCount: res.data.data.length,
          });
        }
      })
      .catch(err => {
        // setTimeout(() => { this.hideAlert(); }, 1000);
      });
  }

  getSubCategoryList(session) {
    this.showAlert();
    axios
      .get(`${common.getURL()}sayhey/getSubCategoryList`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${session}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          this.setState({
            showAlert: false,
            subCategoryList: res.data.data,
          });
          // setTimeout(() => { this.hideAlert(); }, 1000);
        }
      })
      .catch(err => {
        setTimeout(() => {
          this.hideAlert();
        }, 1000);
        Alert.alert(
          'Error',
          err.response.data.message,
          [{ text: 'OK', onPress: () => null }],
          { cancelable: false },
        );
      });
  }

  renderCategoryList = ({ item, index }) => (
    <View style={styles.categoryColumnView}>
      <ImageBackground
        style={styles.categoryImageBackground}
        resizeMode={'contain'}
        source={{ uri: item.categoryImage }}>
        <View style={styles.flexView} />
        <Text style={styles.categoryTitelText} allowFontScaling={false}>
          {item.categoryName}
        </Text>
      </ImageBackground>
    </View>
  );

  renderSubCategory = ({ item, index }) => (
    <TouchableOpacity
      style={styles.subCategoryDataListColumnView}
      onPress={() => {
        this.props.navigation.navigate('DiscussionDetail', {
          subCategoryId: item.subCategoryId,
        });
      }}>
      <ImageBackground
        resizeMode="contain"
        style={styles.subCategoryImageBackground}
        imageStyle={{ borderTopLeftRadius: 20, borderTopRightRadius: 20 }}
        source={{ uri: item.imageName }}></ImageBackground>
      <View style={styles.subCategoryImageView}>
        <Image
          style={styles.subCategoryImage}
          resizeMode="contain"
          source={{ uri: item.iconName }}
        />
      </View>
      <Text style={styles.subCategoryTitleText} allowFontScaling={false}>
        {item.title}
      </Text>
      <Text
        style={styles.subCategoryDescriptionText}
        ellipsizeMode="tail"
        numberOfLines={4}
        allowFontScaling={false}>
        {item.description}
      </Text>
    </TouchableOpacity>
  );

  renderSubCategoryList = ({ item, index }) => (
    <View style={styles.subCategoryColumnView}>
      {item.subCategoryList.length > 0 && (
        <Text style={styles.subCategoryTitelText} allowFontScaling={false}>
          {item.categoryName}
        </Text>
      )}
      <FlatList
        data={item.subCategoryList}
        renderItem={this.renderSubCategory}
        keyExtractor={item => `${item.subCategoryId}`}
        windowSize={10}
        removeClippedSubviews={true}
        maxToRenderPerBatch={10}
        updateCellsBatchingPeriod={100}
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.subCategoryFlatListStyle}
      />
    </View>
  );

  openDrawer() {
    this.props.navigation.toggleDrawer;
    this.props.navigation.openDrawer();
  }

  render() {
    let {
      categoryDataList,
      showAlert,
      subCategoryList,
      notificationCount,
      notificationList,
    } = this.state;
    return (
      <>
        <StatusBar backgroundColor={'#2E1730'} />
        <View style={styles.flexView}>
          <View style={styles.detailViewHeaderContainer}>
            <View style={styles.detailHeaderRowView}>
              <TouchableOpacity
                style={styles.openCloseDrawerButton}
                onPress={() => {
                  this.openDrawer();
                }}>
                <Image
                  style={styles.backImageTag}
                  source={require('../../../assets/icons/ic_drawer_menu.png')}
                  resizeMode={'contain'}
                />
              </TouchableOpacity>
              <Text
                style={styles.headerTitleTextTag}
                numberOfLines={1}
                ellipsizeMode="tail"
                allowFontScaling={false}>
                Discusstion
              </Text>
              <View style={styles.headerRightSideRowView}>
                <TouchableOpacity
                  style={styles.headerRightSideTalkButton}
                  onPress={() => {
                    this.props.navigation.navigate('Notification', {
                      notificationList: notificationList,
                    });
                  }}>
                  <ImageBackground>
                    <Image
                      style={styles.headerRightSideTalkImage}
                      resizeMode={'contain'}
                      source={require('../../../assets/icons/ic_bell_notification.png')}
                    />
                    <View style={styles.notificationView}>
                      <Text
                        style={styles.notificationCountText}
                        numberOfLines={1}
                        ellipsizeMode={'tail'}>
                        {notificationCount.toString()}
                      </Text>
                    </View>
                  </ImageBackground>
                </TouchableOpacity>
              </View>
              {/* <View style={styles.headerRightSideRowView}>
                                <TouchableOpacity style={styles.headerRightSideTalkButton}>
                                    <Image style={styles.headerRightSideTalkImage}
                                        resizeMode={'contain'} source={require('../../../assets/icons/ic_talk.png')} />
                                </TouchableOpacity>
                            </View> */}
            </View>
          </View>
          {/* <ScrollView nestedScrollEnabled={true} showsVerticalScrollIndicator={false}> */}
          <View style={styles.headerRowView}>
            <TouchableOpacity
              style={styles.addCategoryButton}
              onPress={() => {
                this.props.navigation.navigate('CategoryList', {
                  pageName: 'home',
                });
              }}>
              <Image
                style={styles.addCategoryImage}
                source={require('../../../assets/icons/ic_add_btn.png')}
              />
            </TouchableOpacity>
            <FlatList
              data={categoryDataList}
              renderItem={this.renderCategoryList}
              windowSize={10}
              removeClippedSubviews={true}
              maxToRenderPerBatch={10}
              updateCellsBatchingPeriod={100}
              keyExtractor={item => `${item.categoryId}`}
              horizontal={true}
              style={styles.catgoryFlatListStyle}
              showsHorizontalScrollIndicator={false}
            />
            {/* </ScrollView> */}
          </View>
          <FlatList
            data={subCategoryList}
            renderItem={this.renderSubCategoryList}
            windowSize={10}
            removeClippedSubviews={true}
            maxToRenderPerBatch={10}
            updateCellsBatchingPeriod={100}
            keyExtractor={item => `${item.categoryId}`}
            showsVerticalScrollIndicator={false}
            style={styles.subCategoryMainFlatListStyle}
          />
        </View>
        {showAlert && (
          <ProgressDialog
            onDismiss={() => {
              this.setState({ showAlert: false });
            }}
            color={'white'}
          />
        )}
        <Footer
          imageSource={this.state.profilePhoto}
          homeButton={() => {
            this.props.navigation.replace('SayHey');
          }}
          searchButton={() => {
            this.props.navigation.replace('SearchPost');
          }}
          sharePostButton={() => {
            this.props.navigation.replace('SharePost');
          }}
          fourmButton={() => {
            // this.props.navigation.goBack(null)
          }}
          profileButton={() => {
            this.props.navigation.replace('UserProfile');
          }}
        />
      </>
    );
  }
}
