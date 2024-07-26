import { StyleSheet, Dimensions, Platform } from 'react-native';
import { fontSize, fontName, sizeMmatters, colorName } from '../../theme';

const screenWidth = Dimensions.get('screen').width;
const screenHeight = Dimensions.get('screen').height;

const styles = StyleSheet.create({
  // ========== Header VIEW STYLE ==========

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

  headerViewStyle: {
    width: '100%',
    height: '10%',
    // justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: '3%',
    flexDirection: 'row',
    marginTop: 10,
  },

  headerTextStyle: {
    textAlign: 'left',
    fontFamily: fontName.Nunito_Regular,
    fontWeight: '700',
    color: colorName.whiteColor,
    fontSize: fontSize.font_2_6,
  },

  // ========== Listner Details VIEW STYLE ==========

  imgViewStyle: {
    width: screenWidth / 2.3,
    height: screenWidth / 2.3,
    borderRadius: screenWidth / 2.3,
    overflow: 'hidden',
    marginTop: '5%',
  },

  imgStyle: {
    width: '100%',
    height: '50%',
    borderRadius: screenWidth / 2,
    overflow: 'hidden',
  },

  feedbackSubTitleText: {
    textAlign: 'center',
    alignSelf: 'flex-start',
    marginTop: 15,
    justifyContent: 'center',
    fontSize: 17,
    fontWeight: '800',
    fontFamily: 'Nunito-Regular',
    color: 'black',
  },
  detailsViewStyle: {
    width: '100%',
    height: '100%',
    marginTop: '2%',
    padding: 6,
    flex: 1,
    flexWrap: 'wrap',
    borderWidth: 1,
    borderBottomColor: 'black',
    borderColor: 'black',
  },

  nameTextStyle: {
    textAlign: 'left',
    fontFamily: fontName.Nunito_Regular,
    fontWeight: '700',
    color: colorName.bgPurpleColor,
    fontSize: fontSize.font_2_6,
  },
  langTextStyle: {
    textAlign: 'left',
    fontFamily: fontName.Nunito_Regular,
    fontWeight: '400',
    color: colorName.bgPurpleColor,
    fontSize: fontSize.font_2_0,
  },

  // ========== Button VIEW STYLE ==========
  btnViewStyle: {
    alignItems: 'center',
    position: 'absolute',
    bottom: '3%',
  },

  // ========== Rating star VIEW STYLE ==========

  starViewStyle: {
    width: '35%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: '3%',
  },

  icStarStyle: {
    width: screenWidth / 20,
    height: screenWidth / 20,
    overflow: 'hidden',
  },

  small: {
    fontSize: 12,
  },

  mainChat: {
    backgroundColor: '#b6f4fc',
  },

  chatMsgStyle: {
    borderRadius: 4,
    backgroundColor: colorName.whiteColor,
    padding: 13,
    margin: 5,
    borderWidth: 1,
    borderColor: 'grey',
  },

  row: {
    flexDirection: 'row',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    backgroundColor: 'white',
  },
  avatar: {
    borderRadius: 20,
    width: 40,
    height: 40,
    marginRight: 10,
  },
  rowText: {
    flex: 1,
  },
  message: {
    fontSize: 18,
  },
  sender: {
    fontWeight: 'bold',
    paddingRight: 10,
  },

  modalContainer: {
    width: '100%',
    borderTopColor: '#ddd',
    borderTopWidth: 1,
    elevation: 1,
    height: 400,
    backgroundColor: '#fff',
    position: 'absolute',
    bottom: 0,
    zIndex: 10,
    paddingVertical: 50,
    paddingHorizontal: 20,
  },
  modalinput: {
    borderWidth: 2,
    padding: 15,
  },
  modalsubheading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  mmessageWrapper: {
    width: '100%',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  mmessage: {
    maxWidth: '100%',
    backgroundColor: '#f5ccc2',
    padding: 10,
    borderRadius: 10,
    marginBottom: 2,
  },
  mvatar: {
    marginRight: 5,
  },
  cchat: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 5,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
    height: 80,
    marginBottom: 10,
  },
  cavatar: {
    marginRight: 15,
  },
  cusername: {
    fontSize: 18,
    marginBottom: 5,
    fontWeight: 'bold',
  },
  cmessage: {
    fontSize: 14,
    opacity: 0.7,
  },
  crightContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flex: 1,
  },
  ctime: {
    opacity: 0.5,
  },

  footer: {
    flexDirection: 'row',
    backgroundColor: '#eee',
  },
  input: {
    paddingHorizontal: 20,
    fontSize: 18,
    flex: 1,
  },

  msgTimeStyle: {
    fontWeight: 'bold',
    position: 'relative',
    fontSize: 13,
    right: 0,
  },
});

export default styles;
