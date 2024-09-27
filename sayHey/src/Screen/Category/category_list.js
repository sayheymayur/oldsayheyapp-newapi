import 'react-native-gesture-handler';
import React from "react";
import {
    SafeAreaView,
    Platform,
    Text,
    Dimensions,
    StatusBar,
    Image,
    TouchableOpacity,
    ImageBackground,
    View,
    FlatList,
    Alert,
    BackHandler
} from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import common from "../../data/common";
import SuccessErrorDailog from '../../component/success_error_dailog';
import ProgressDialog from '../../component/progress_dialog';
import CategoryDetailsDailog from '../../component/category_details_dailog';
import styles from './style';

const { width, height } = Dimensions.get('window');

export default class CategoryList extends React.Component {
    
    constructor(props) {
        super(props);
        this.state = {
            accessToken: '',
            showAlert: false,
            categoryDataList: [],
            categoryId: 0,
            categoryName: '',
            isCategoryDetailDailog: false,
            selectedCategoryList: [],
            categoryDesc: '',
            categoryImage: '',
            categoryTags: '',
            categoryStatus: 0,
            isErrorSelectedCategory: false,
            isCategoryCreated: false,
            createdMsg: '',
            pageName: '',
        };
    }

    componentDidMount() {
        
        ScreenAnalytics("CategoryList");

        BackHandler.addEventListener('hardwareBackPress', this.back_Button_Press);
        AsyncStorage.getItem('accessToken').then(session => {
            this.setState({
                accessToken: session,
                pageName: this.props.route.params.pageName
            })
            this.props.route.params.pageName === 'home' ? this.GetSaveCategoryByUser(session) : this.getCategoryList(session);
        });
    }

    componentWillUnmount() {
        BackHandler.removeEventListener('hardwareBackPress', this.back_Button_Press);
    }

    back_Button_Press = () => {
        this.props.route.params.pageName === 'home' ? this.props.navigation.replace('Discussion') : this.props.navigation.goBack(null)
        return true;
    }

    GetSaveCategoryByUser(session) {
        axios.get(`${common.getURL()}sayhey/getSaveCategoryByUser`, {
            "headers": {
                "content-type": "application/json",
                "Authorization": `Bearer ${session}`,
            },
        }).then(res => {
            if (res.data.success === true) {
                let catData = res.data.data.replace(/['"]+/g, '');
                this.getCategoryList(session, catData);
            }
        }).catch(err => {
            Alert.alert(
                "Error",
                err.response.data.message,
                [
                    { text: "OK", onPress: () => null }
                ],
                { cancelable: false }
            );
        })
    }

    getCategoryList(session, catData) {
        this.showAlert();
        axios.get(`${common.getURL()}sayhey/getCategoryList`, {
            "headers": {
                "content-type": "application/json",
                "Authorization": `Bearer ${session}`,
            },
        }).then(res => {
            if (res.data.success === true) {
                let categoryDataList = [];
                if (this.props.route.params.pageName === 'home') {
                    res.data.data.forEach((items, index) => {
                        categoryDataList.push({
                            categoryDesc: items.categoryDesc,
                            categoryId: items.categoryId,
                            categoryImage: items.categoryImage,
                            categoryName: items.categoryName,
                            lastUpdatedDateTime: items.lastUpdatedDateTime,
                            status: items.status,
                            tags: items.tags,
                            isSelected: catData.split(",").some(xv => items.categoryId === parseInt(xv))
                        })
                    });
                } else {
                    res.data.data.forEach((items, index) => {
                        categoryDataList.push({
                            categoryDesc: items.categoryDesc,
                            categoryId: items.categoryId,
                            categoryImage: items.categoryImage,
                            categoryName: items.categoryName,
                            lastUpdatedDateTime: items.lastUpdatedDateTime,
                            status: items.status,
                            tags: items.tags,
                            isSelected: false
                        })
                    });
                }

                this.setState({
                    categoryDataList: categoryDataList,
                    showAlert: false
                })
                // setTimeout(() => { this.hideAlert(); }, 1000);
            }
        }).catch(err => {
            setTimeout(() => { this.hideAlert(); }, 1000);
            Alert.alert(
                "Error",
                err.response.data.message,
                [
                    { text: "OK", onPress: () => null }
                ],
                { cancelable: false }
            );
        })
    }

    showAlert = () => {
        this.setState({
            showAlert: true
        });
    };

    hideAlert = () => {
        this.setState({
            showAlert: false
        });
    };

    changeClickStatus(item) {
        let categoryDataList = JSON.parse(JSON.stringify(this.state.categoryDataList));
        categoryDataList.forEach(ele => {
            if (ele.categoryId == item.categoryId) {
                ele["isSelected"] = !ele.isSelected
            }
        })
        let totalSelectedList = categoryDataList.filter(x => x.isSelected).length;
        if (totalSelectedList <= 3) {
            this.setState({ categoryDataList: categoryDataList })
        }
    }

    renderCategoryList = ({ item, index }) => {
        return (
            <View style={styles.categoryView}>
                <TouchableOpacity style={styles.categoryImageButton} activeOpacity={0.7} onPress={() => {
                    this.changeClickStatus(item);
                }}>
                    <ImageBackground style={styles.categoryImageBackground} imageStyle={{ borderRadius: width / 8, }} resizeMode={'contain'} source={{ uri: item.categoryImage }} >
                        {item.isSelected === true ? <TouchableOpacity style={styles.categorySelectButton}
                            onPress={() => {
                                this.changeClickStatus(item);
                            }}>
                            <Image style={styles.categoryAddImage} resizeMode='contain'
                                source={item.isSelected && require('../../../assets/icons/ic_cate_selected.png')} />
                        </TouchableOpacity> :
                            <TouchableOpacity style={styles.categoryAddButton}
                                onPress={() => {
                                    this.changeClickStatus(item);
                                }}>
                                <Image style={styles.categoryAddImage} resizeMode='contain'
                                    source={!item.isSelected && require('../../../assets/icons/ic_add_btn.png')} />
                            </TouchableOpacity>}
                        <View style={styles.flexView} />
                    </ImageBackground>
                    {/* <TouchableOpacity style={styles.categoryInfoButton}
                    onPress={() => {
                        this.setState({
                            isCategoryDetailDailog: true,
                            categoryId: item.categoryId,
                            categoryName: item.categoryName,
                            categoryDesc: item.categoryDesc,
                            categoryImage: item.categoryImage,
                            categoryTags: item.tags,
                            categoryStatus: item.status
                        })
                    }}>
                    <Image style={styles.categoryInfoImage} resizeMode='contain' source={require('../../../assets/icons/ic_category_detail_icon.png')} />
                </TouchableOpacity> */}
                    <Text style={styles.categoryNameTitle} numberOfLines={2} allowFontScaling={false}>{item.categoryName}</Text>
                </TouchableOpacity>
            </View>
        )
    }

    chechMaxThreeCategorySelect() {
        let selectedCatCount = 0;
        let selectedCategory = [];
        for (let i = 0; i < this.state.categoryDataList.length; i++) {
            if (this.state.categoryDataList[i].isSelected === true) {
                selectedCatCount = selectedCatCount + 1;
                selectedCategory.push(this.state.categoryDataList[i].categoryId)
            }
        }
        if (selectedCatCount < 1) {
            this.setState({
                isErrorSelectedCategory: true,
                isCategoryCreated: false
            })
        } else {
            this.showAlert();
            const params = JSON.stringify({
                "categoryIds": selectedCategory.toString(),
            });
            axios.post(`${common.getURL()}sayhey/saveCategoryByUser`, params, {
                "headers": {
                    "content-type": "application/json",
                    "Authorization": `Bearer ${this.state.accessToken}`,
                },
            }).then(res => {
                if (res.data.success === true) {
                    this.setState({
                        isCategoryCreated: true,
                        isErrorSelectedCategory: true,
                        createdMsg: res.data.message,
                        showAlert: false
                    })
                }
                // setTimeout(() => { this.hideAlert(); }, 1000);
            }).catch(err => {
                setTimeout(() => { this.hideAlert(); }, 1000);
                Alert.alert(
                    "Error",
                    err.response.data.message,
                    [
                        { text: "OK", onPress: () => null }
                    ],
                    { cancelable: false }
                );
            })
        }
    }

    render() {
        const { showAlert, categoryDataList, categoryId, categoryName, categoryDesc, isCategoryDetailDailog, categoryImage, categoryTags, categoryStatus, isErrorSelectedCategory, isCategoryCreated, createdMsg } = this.state;
        return (
            <ImageBackground style={styles.safeAreaViewConainer}>
                <StatusBar backgroundColor={'#2E1730'} />
                <Image style={styles.logoImage} resizeMode='contain' source={require('../../../assets/icons/splash_logo.png')} />
                <Text style={styles.issueTitelText} allowFontScaling={false}>Select relevant categories so as a guide we can address your problems.</Text>
                {/* <Text style={styles.issueSubTitelText} allowFontScaling={false}>Select Three or more categorie that you are interested in.</Text> */}
                <View style={styles.userRegisterCardView}>
                    <FlatList
                        data={categoryDataList}
                        renderItem={this.renderCategoryList}
                        keyExtractor={(item) => `${item.categoryId}`}
                        windowSize={10}
                        removeClippedSubviews={true}
                        maxToRenderPerBatch={10}
                        updateCellsBatchingPeriod={100}
                        showsVerticalScrollIndicator={false}
                        numColumns={3}
                        style={{
                            width: width - 10,
                            alignSelf: 'flex-start',
                            // marginBottom: 50,
                            // height: height
                        }}
                        ListEmptyComponent={<Image style={styles.noRecordFoundImage} resizeMode={'contain'} source={require('../../../assets/icons/ic_norecord_found.png')} />
                        } ListFooterComponent={<TouchableOpacity style={styles.loginButton} onPress={() => {
                            this.chechMaxThreeCategorySelect();
                        }}>
                            <Image style={styles.skipImage} resizeMode={'contain'} source={require('../../../assets/icons/ic_arrow_left.png')} />
                        </TouchableOpacity>}
                    />
                </View>
                {showAlert &&
                    <ProgressDialog
                        onDismiss={() => {
                            this.setState({ showAlert: false, })
                        }} color={'white'} />
                }
                {isCategoryDetailDailog &&
                    <CategoryDetailsDailog
                        onDismiss={() => {
                            this.setState({ isCategoryDetailDailog: false, })
                        }}
                        onPress={() => {
                            this.setState({ isCategoryDetailDailog: false, })
                        }}
                        categoryId={categoryId}
                        categoryName={categoryName}
                        categoryImage={categoryImage}
                        categoryDesc={categoryDesc}
                        categoryTags={categoryTags}
                        categoryStatus={categoryStatus} />
                }
                {isErrorSelectedCategory &&
                    <View style={styles.dailogContainer}>
                        <SuccessErrorDailog onDismiss={() => {
                            this.setState({
                                isErrorSelectedCategory: false
                            })
                        }}
                            titleMsg={isCategoryCreated === true ? "Success" : "Warning"}
                            imagePath={isCategoryCreated === true ? require('../../../assets/icons/check_circle.gif') : require('../../../assets/icons/ic_cancel.gif')}
                            responseMessage={isCategoryCreated === true ? createdMsg : "Select minimum 1 categories"}
                            onPress={() => {
                                isCategoryCreated === true ?
                                    this.props.route.params.pageName === 'home' && this.props.navigation.replace('WelcomeTo')
                                    // this.props.navigation.replace('SayHey')
                                    //  : this.props.navigation.replace('InfluencersList') 
                                    :
                                    this.setState({
                                        isErrorSelectedCategory: false
                                    })
                            }} />
                    </View>}
            </ImageBackground>
        )
    }
}