import { Platform, Text, View } from 'react-native';

export default CommunityScreen = () => {
  return (
    <View
      style={{
        paddingTop: Platform.OS == 'ios' ? 60 : 20,
      }}>
      <Text>Community page</Text>
    </View>
  );
};
