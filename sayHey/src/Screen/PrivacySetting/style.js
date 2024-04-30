import { StyleSheet, Dimensions } from 'react-native';
const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
    safeAreaViewConainer: {
        flex: 1,
        width: '100%',
        backgroundColor: '#fff',
        alignContent: 'flex-start',
        alignItems: 'flex-start',
        alignSelf: 'flex-start',
        height: height
    },
    rowViewContainer: {
        flexDirection: 'row'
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
    HeaderTitleTextTag: {
        textAlign: 'left',
        alignSelf: 'center',
        justifyContent: 'flex-start',
        fontSize: 20,
        marginLeft: 10,
        flex: 1,
        fontFamily: 'Nunito-SemiBold',
        color: '#fff',
    },
    userRegisterCardView: {
        flexDirection: 'column',
        backgroundColor: 'white',
        width: width,
        // marginTop: 30,
        height: height
    },
    userMainRowView: {
        flexDirection: 'row',
        alignContent: 'flex-start',
        alignItems: 'flex-start',
        alignSelf: 'flex-start',
        margin: 20,
    },
    userMainRowView1: {
        flexDirection: 'row',
        alignContent: 'flex-start',
        alignItems: 'flex-start',
        alignSelf: 'flex-start',
        marginBottom: 10,
        marginLeft: 20,
        marginRight: 20,
    },
    userMainRowView2: {
        flexDirection: 'row',
        alignContent: 'flex-start',
        alignItems: 'flex-start',
        alignSelf: 'flex-start',
        marginTop: 10,
        marginBottom: 10,
        marginLeft: 20,
        marginRight: 20,
    },
    subTitleText: {
        fontFamily: 'Nunito-Regular',
        fontSize: 14,
        alignContent: 'flex-start',
        alignItems: 'center',
        textAlign: 'left',
        color: 'black',
        flex: 1,
    },
})
export default styles;