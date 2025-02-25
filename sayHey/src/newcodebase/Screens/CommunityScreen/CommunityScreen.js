import {
  Dimensions,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  SafeAreaView,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Colors from '../../Styles/Colors';
import { useState } from 'react';
import PostsList from '../../Components/PostsList/PostsList';
import NotificationsList from '../../Components/NotificationsList/NotificationsList';
const { width, height } = Dimensions.get('window');

export default CommunityScreen = () => {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState('forYou');

  return (
    <SafeAreaView style={styles.container}>
      {/* Fixed Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => setActiveTab('forYou')}
          style={activeTab == 'forYou' ? styles.activeTab : styles.inActiveTab}>
          <Text
            style={{
              fontWeight: '700',
              color:
                activeTab == 'forYou' ? Colors.primaryBlue950 : Colors.black,
            }}>
            For You
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setActiveTab('trending')}
          style={
            activeTab == 'trending' ? styles.activeTab : styles.inActiveTab
          }>
          <Text
            style={{
              fontWeight: '700',
              color:
                activeTab == 'trending' ? Colors.primaryBlue950 : Colors.black,
            }}>
            Trending
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setActiveTab('notifications')}
          style={
            activeTab == 'notifications' ? styles.activeTab : styles.inActiveTab
          }>
          <Text
            style={{
              fontWeight: '700',
              color:
                activeTab == 'notifications'
                  ? Colors.primaryBlue950
                  : Colors.black,
            }}>
            Notifications
          </Text>
        </TouchableOpacity>
      </View>

      {/* Scrollable Content */}
      <View style={styles.contentWrapper}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {activeTab == 'forYou' ? (
            <PostsList />
          ) : activeTab == 'trending' ? (
            <Text>Trending section</Text>
          ) : activeTab == 'notifications' ? (
            <NotificationsList />
          ) : null}
        </ScrollView>
      </View>
      <TouchableOpacity
        onPress={() => navigation.navigate('CreatePostScreen')}
        style={styles.createPostButton}>
        <Image
          source={require('../../assets/addIcon.png')}
          style={{ width: 20, height: 20, marginRight: 10 }}
        />
        <Text style={styles.createPostText}>Create a post</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  header: {
    height: 80,
    flexDirection: 'row',

    justifyContent: 'center',
    alignItems: 'center',
  },

  contentWrapper: {
    flex: 1,
  },
  scrollContent: {
    paddingVertical: 0,
  },

  activeTab: {
    backgroundColor: Colors.primaryBlue400,
    paddingTop: 8,
    paddingBottom: 8,
    paddingLeft: 16,
    paddingRight: 16,
    borderRadius: 8,
    marginRight: 20,
  },
  inActiveTab: {
    paddingTop: 8,
    paddingBottom: 8,
    paddingLeft: 16,
    paddingRight: 16,
    borderRadius: 8,
    marginRight: 20,
  },
  createPostButton: {
    position: 'absolute',
    bottom: Platform.OS == 'ios' ? width * 0.16 : width * 0.08,
    right: width * 0.08,
    backgroundColor: Colors.primaryBlue400,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  createPostText: {
    fontWeight: '700',
    fontSize: 16,
    color: Colors.primaryBlue950,
  },
});
