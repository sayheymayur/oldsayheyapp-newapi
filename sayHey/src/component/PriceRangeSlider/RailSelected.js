import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { colorName } from '../../theme';
const RailSelected = () => <View style={styles.root} />;

export default memo(RailSelected);

const styles = StyleSheet.create({
  root: {
    height: 5,
    backgroundColor: colorName.bgPurpleColor,
    borderRadius: 2,
  },
});
