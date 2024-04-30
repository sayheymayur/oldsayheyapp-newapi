import { StyleSheet, Dimensions, Platform } from 'react-native';
const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
    ViewHeaderContainer: {

        flexDirection: 'row',
        justifyContent: "center",
        width: width,
        alignContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        backgroundColor: '#2E1730',
        // height: 100,
        paddingTop: Platform.OS === 'ios' ? 30 : 0,
        paddingHorizontal: 20,
    },

    backImageTag: {
        justifyContent: 'flex-start',
        width: 20,
        height: 20,
        // marginTop: Platform.OS === 'ios' ? 20 : 0,
    },

    logoImageViewStyle: {
        // width:120,
        flex: 1,
        width: width / 3,
        height: 60,
        alignItems: 'center',
        justifyContent: 'center',
        // marginTop: Platform.OS === 'ios' ? 20 : 0,
    },
    logoImageStyle: {
        width: width / 3,
        height: 50,

    },
})
export default styles;

