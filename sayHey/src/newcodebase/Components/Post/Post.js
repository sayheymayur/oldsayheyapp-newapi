import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  Touchable,
  TouchableOpacity,
  View,
} from 'react-native';
import Colors from '../../Styles/Colors';
import { useNavigation } from '@react-navigation/native';
import PostMenuPopup from '../PostMenuPopup/PostMenuPopup';
import { useState } from 'react';
const { width, height } = Dimensions.get('window');

export default Post = props => {
  const navigation = useNavigation();
  const [showMenu, setShowMenu] = useState(false);
  return (
    <View style={styles.container}>
      {showMenu && <PostMenuPopup closePopup={() => setShowMenu(false)} />}
      <View style={styles.headerWrapper}>
        <Image
          source={{
            uri: 'https://placehold.co/100x100/lightblue/lightblue.jpg',
          }}
          style={styles.avatar}
        />
        <View style={styles.listenerDataWrapper}>
          <View
            style={{
              width: '100%',
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
            }}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                marginBottom: 5,
              }}>
              <Text style={styles.listenerName}>Arun Muttha</Text>
              <Image
                source={require('../../assets/verifiedIcon.png')}
                style={{ width: 12, height: 12 }}
              />
            </View>
            <TouchableOpacity
              onPress={() => setShowMenu(true)}
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <Text style={styles.dateText}>now</Text>
              <Image
                source={require('../../assets/menuDotsIcon.png')}
                style={{ width: 3, height: 12 }}
              />
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            onPress={() => navigation.navigate('ViewPostScreen')}
            style={{ marginBottom: 20 }}>
            <Text style={styles.commentText}>
              sdfsdfsdf sdfsdfsdf sdfsdfsdf sdfsdfsdfsdfsd fsdfsdfs
              dfsdfsdfsdfsdf sdfsdfsdf sfasdfas sdfsf sfadsf asdfsdfsa dsa
              sfadssdaf sdfdsfsdfasd sdfdsf asdfsdf asdfsdf fdfsdf asdfsdsd
              fsadfasdf
            </Text>
          </TouchableOpacity>
          <View style={{ flexDirection: 'row' }}>
            <View
              style={[styles.actionWrapper, { backgroundColor: '#FFEEEE' }]}>
              <Text style={styles.actionText}>40</Text>
              <Image
                source={require('../../assets/likeOutlineIcon.png')}
                style={{ width: 12, height: 12 }}
              />
            </View>

            <TouchableOpacity
              onPress={() => navigation.navigate('ViewPostScreen')}
              style={[styles.actionWrapper, { backgroundColor: '#E1F3FD' }]}>
              <Text style={styles.actionText}>40</Text>
              <Image
                source={require('../../assets/commentOutlineIcon.png')}
                style={{ width: 12, height: 12 }}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: width * 0.08,

    borderBottomWidth: 1,
    borderBottomColor: '#ADADAD59',
  },
  headerWrapper: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  avatar: {
    width: 40,
    height: 40,
    backgroundColor: 'black',
    borderRadius: 20,
    marginRight: 10,
  },
  listenerDataWrapper: {
    marginLeft: 10,
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  listenerName: {
    marginRight: 5,
    fontSize: 16,
    fontFamily: 'Nunito-Regular',
    fontWeight: '700',
    color: Colors.black,
  },
  dateText: {
    marginRight: 10,
    fontSize: 14,
    fontWeight: '500',
    color: '#999999',
  },

  commentText: {
    fontSize: 14,
    color: Colors.black,
    fontWeight: '400',
  },
  actionWrapper: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 8,
    paddingLeft: 16,
    paddingRight: 16,
    borderRadius: 12,
    marginRight: 10,
  },
  actionText: {
    marginRight: 5,
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primaryBlue950,
  },
  buttonsWrapper: {
    display: 'flex',
    justifyContent: 'space-between',
    width: '100%',
    flexDirection: 'row',
  },
  btnText: {
    marginLeft: 10,
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primaryBlue950,
  },
});
