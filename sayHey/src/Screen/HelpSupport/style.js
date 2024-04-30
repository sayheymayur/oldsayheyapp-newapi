import { StyleSheet, Dimensions } from 'react-native';
const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
    safeAreaViewConainer: {
        flex: 1,
        width: width,
        height: height,
        backgroundColor: '#fff',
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
        width: 20,
        height: 20,
        marginLeft: 10,
        marginTop: 6
    },
    headerMenuIconView: {
        justifyContent: 'center',
        flexDirection: 'row',
        width: 40,
        alignContent: 'center',
        alignItems: 'flex-start'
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
        // flex: 1,
        // marginTop: 30,
        height: height
    },
    postCountColumnView: {
        marginLeft: 40,
        alignContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        flexDirection: 'column',
    },
    aboutMeProfilePicImageBg: {
        height: width / 4,
        width: width / 4,
        alignContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        justifyContent: 'center',
        marginTop: 50
    },
    sayheyTitleText: {
        textAlign: 'center',
        alignSelf: 'center',
        justifyContent: 'center',
        fontSize: 20,
        marginTop: 20,
        fontFamily: 'Nunito-SemiBold',
        color: 'black',
    },
    helpMainText: {
        lineHeight: 30,
        textAlign: 'center',
        alignSelf: 'center',
        justifyContent: 'center',
        fontSize: 18,
        margin: 20,
        fontFamily: 'Nunito-Regular',
        color: 'black',
    },
    helpChildText: {
        lineHeight: 30,
        textAlign: 'center',
        alignSelf: 'center',
        justifyContent: 'center',
        fontSize: 18,
        fontFamily: 'Nunito-Regular',
        color: '#3229BF',
    },
    buttonRowView: {
        flexDirection: 'row',
        width: width,
        alignContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        justifyContent: 'center',
        marginTop: 50
    },
    imageButton: {
        width: width / 6,
        height: width / 6,
        borderRadius: width / 3,
        backgroundColor: '#6B5AED',
        justifyContent: 'center'
    },
    imageIcon: {
        width: width / 6 - 30,
        height: width / 6 - 30,
        alignContent: 'center',
        alignItems: 'center',
        alignSelf: 'center'
    },
    whatsappButton: {
        width: width / 6,
        height: width / 6,
        borderRadius: width / 3,
        backgroundColor: '#52D575',
        justifyContent: 'center',
        marginLeft: 20,
        marginRight: 20,
    },
    callButton: {
        width: width / 6,
        height: width / 6,
        borderRadius: width / 3,
        backgroundColor: '#3229BF',
        justifyContent: 'center'
    }
})
export default styles;