import { StyleSheet, Dimensions, Platform } from 'react-native';
const { width, height } = Dimensions.get('window');
const screenWidth = Dimensions.get('screen').width;
const screenHeight = Dimensions.get('screen').height;

const styles = StyleSheet.create({

    // Main view Style
    mainViewStyle: {
        width: screenWidth,
        height: "100%",
        backgroundColor: '#2E1730',
    },

    // ========== Header View Style ==========

    // header main View Style
    headerViewMainStyle: {
        width: "100%",
        height: Platform.OS == "ios" ? "12%" : "6%",
        paddingHorizontal: "5%",
    },

    // header View Style
    headerViewStyle: {
        flexDirection: 'row',
        //  justifyContent:'center',
        alignItems: 'center',
        width: "100%",
        height: "100%",
        paddingTop: Platform.OS == "ios" ? "10%" : 0,
    },

    // header Touchable Style
    btnBackTouchableStyle: {
        width: screenWidth / 12,
        height: screenWidth / 8,
        justifyContent: 'center',
        alignItems: 'flex-start',
    },

    // header back img Style
    backImgStyle: {
        width: 20,
        height: 20,
    },

    // header Title Style
    titleTextStyle: {
        textAlign: 'left',
        fontSize: 20,
        fontFamily: 'Nunito-SemiBold',
        fontWeight: 'bold',
        color: '#fff',
    },


    // ========== UI View Style ==========

    uiViewStyle: {
        width: screenWidth,
        height: "100%",
        backgroundColor: '#EEEEEE',
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,

    },


    // ========== Years Title  Style ==========

    // years title main view Style
    yearsTitleViewStyle: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingTop: "3%",
        // paddingBottom: "3%",
        paddingHorizontal: "5%",
    },

    // years title view Style
    titleViewStyle: {
        justifyContent: 'center',
        alignItems: 'center',
        height: screenWidth / 8,

    },

    // years title text Style
    yearstitleTextStyle: {
        textAlign: 'left',
        textAlignVertical: 'center',
        fontSize: 20,
        fontFamily: 'Nunito-SemiBold',
        fontWeight: 'bold',
        color: '#000000',
    },

    // pre & Next Touchable Style
    preNextTouchableStyle: {
        width: screenWidth / 8,
        height: screenWidth / 8,
        justifyContent: 'center',
        alignItems: 'center',
    },



    // ========== Flatlist Mood Tracker  Style ==========

    // flatlist Style view
    flViewStyle: {
       // flex: 1,
          height: "80%",
        
    },

    // Mood Details Main View Style
    moodDetailsMainViewStyle: {
        width: screenWidth,
        paddingHorizontal: "2%",
    },

  // Mood Details  View Style
    moodDetailsViewStyle: {
        flexDirection: "row",
        width: "100%",
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'white',
        borderRadius: 10,
        paddingVertical: "5%",
        paddingHorizontal: "3%",
        marginTop: "3%"
    },

     //fl week Text Style
    weekTitleTextStyle: {
        textAlign: 'left',
        fontSize: 14,
        fontFamily: 'Nunito-SemiBold',
        color: '#616161',
    },

     //fl Date Text Style
    dateTitleTextStyle: {
        fontSize: 20,
        fontFamily: 'Nunito-SemiBold',
        fontWeight: 'bold',
        color: '#2E1730',
    },

    //fl Count Text Style
    countTextStyle: {
        textAlign: 'center',
        fontSize: 40,
        fontFamily: 'Nunito-SemiBold',
        fontWeight: 'bold',
        color: '#616161',
    },


})


export default styles;