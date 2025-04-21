import { Image, StyleSheet, View } from 'react-native';

const AvatarGroup = props => {
  return (
    <View style={styles.avatarWrapper}>
      {props.data.slice(0, 6).map((item, index) => {
        return (
          <Image
            key={index}
            source={{ uri: item.profilePhoto }}
            style={[styles.avatar, { zIndex: -index }]}
          />
        );
      })}
    </View>
  );
};

export default AvatarGroup;

const styles = StyleSheet.create({
  avatarWrapper: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: 30,
    borderColor: 'white',
    borderWidth: 2,
    resizeMode: 'contain',
    marginRight: -10,
  },
});
