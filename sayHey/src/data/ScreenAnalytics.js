import React, { useState, useEffect } from 'react';
import { Platform } from 'react-native';
import analytics from '@react-native-firebase/analytics';

const ScreenAnalytics = pageTitle => {
  analytics().logScreenView({
    screen_name: Platform.OS === 'ios' ? 'ios_' + pageTitle : pageTitle,
    screen_class: Platform.OS === 'ios' ? 'ios_' + pageTitle : pageTitle,
  });
};

export default ScreenAnalytics;
