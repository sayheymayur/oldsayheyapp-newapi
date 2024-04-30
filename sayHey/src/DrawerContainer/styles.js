import { StyleSheet, Platform } from 'react-native';

const styles = StyleSheet.create({
  content: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'center',
    backgroundColor: '#fff'
    // height: 20, //this is just to test if the platform is iOS to give it a height of 18, else, no height (Android apps have their own status bar)
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    flexDirection: 'column',
    // height: 20, //this is just to test if the platform is iOS to give it a height of 18, else, no height (Android apps have their own status bar)
  },
  lineStyle: {
    height: 1.5,
    backgroundColor: '#1d5394',
    // width: 300,
    marginBottom: 5,
    alignSelf: 'stretch',
    // justifyContent: 'space-between',
  },
  userInfoSection: {
    alignContent: 'center',
    backgroundColor: '#FFE600',
    width: 280,
    height: 120,
    alignSelf: 'center'
  },
  title: {
    fontSize: 14,
    fontFamily: 'Nunito-Regular',
    color: '#000000',
  },
  poweredByTitle: {
    fontSize: 18,
    fontFamily: 'Nunito-Bold',
    color: '#000000',
    paddingLeft: 20,
  },
  poweredByAppTitle: {
    fontSize: 14,
    fontFamily: 'Nunito-Regular',
    color: '#000000',
    paddingLeft: 20,
    marginTop: -10
  },
  subTitle: {
    fontSize: 12,
    fontFamily: 'Nunito-Regular',
    color: '#000000',
  },
  caption: {
    fontSize: 14,
    marginTop: -10,
    fontFamily: 'Nunito-Regular',
    color: '#bbbcc1',
  },
  topMainHeaderRowView: {
    flexDirection: 'row',
    alignContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    paddingTop: 20
  },
  topMainChildHeaderRowView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignContent: 'center',
    marginBottom: 10,
    paddingTop: 20
  },
  topMainProfileView: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    alignContent: 'center',
    backgroundColor: 'white',
    marginRight: 15,
    marginTop: 10
  },
  topMainProfileImage: {
    height: 60,
    width: 60,
    borderRadius: 30,
  },
  topMainTitleView: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    alignContent: 'flex-start',
    marginTop: 5
  },
  topMainSubTitleView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignContent: 'center',
    marginTop: -10
  },
  topMainEditIcon: {
    width: 30,
    height: 30,
    marginLeft: 15
  },
  scrollViewContainer: {
    alignSelf: 'flex-start',
    flex: 1,
    width: '100%',
    marginTop: 15
  },
  referralCodeMainRowView: {
    flex: 1,
    marginLeft: 20,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    justifyContent: 'center'
  },
  referralCodeRowView: {
    backgroundColor: '#F1F1F1',
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    justifyContent: 'center'
  },
  referralCodeText: {
    textAlign: 'center',
    textAlignVertical: 'center',
    alignContent: 'center',
    marginLeft: 20,
    marginRight: 20,
  },
  referralCopyButton: {
    width: 40,
    height: 40,
    backgroundColor: '#3229BF',
    alignContent: 'center',
    justifyContent: 'center'
  },
  referralCopyImage: {
    width: 30,
    height: 30,
    alignContent: 'center',
    alignItems: 'center',
    alignSelf: 'center'
  },
  referralWhatsappButton: {
    marginLeft: 20,
    width: 40,
    height: 40,
    alignContent: 'center',
    justifyContent: 'center'
  },
  referralWhatsappImage: {
    width: 30,
    height: 30,
    alignContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    tintColor: '#07AA2A'
  },

});

export default styles;
