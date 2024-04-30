import { StyleSheet, Dimensions } from 'react-native';
const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
    safeAreaViewConainer: {
        width: width,
        height: height,
        backgroundColor: '#2E1730',
        alignContent: 'flex-start',
        alignItems: 'flex-start',
        alignSelf: 'flex-start',
    },
    userMobileRegisterImageBg: {
        width: width,
        height: 455,
    },
    ViewHeaderContainer: {
        flexDirection: "row",
        justifyContent: "center",
        width: width,
        alignContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        height: 80,
    },
    backImageTag: {
        justifyContent: 'flex-start',
        width: 30,
        height: 30,
        marginLeft: 10,
        marginTop: 6
    },
    editProfileBackImageTag: {
        justifyContent: 'flex-start',
        marginLeft: 10,
        width: 30,
        height: 30,
        marginTop: 6
    },
    editProfileHeaderTitleTextTag: {
        textAlign: 'left',
        alignSelf: 'center',
        justifyContent: 'flex-start',
        fontSize: 20,
        marginLeft: 20,
        flex: 1,
        fontFamily: 'Nunito-SemiBold',
        color: '#fff',
    },
    userRegisterCardView: {
        flexDirection: 'column',
        backgroundColor: 'white',
        width: width,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingHorizontal:"5%",
        // backfaceVisibility:'#EEEEEE',
        
        // flex: 1,
        // marginTop: 30,
        height: height
    },
})
export default styles;