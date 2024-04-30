import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Toast from 'react-native-simple-toast';

import PriceRangeSlider from '../../PriceRangeSlider';
import styles from './style';
import LrFlatlistStyle from '../../../style/LrFlatlistStyle';
import { colorName, commonText, icons, screenName } from '../../../theme';

let _lowPrice = 0;
let _highPrice = 100;

const FilterView = props => {
  const navigation = useNavigation();
  const {
    OnClickFilterValue,
    OnClickLanguageFilter,
    OnClickFilterClose,
    languageList,
  } = props;

  const [_modalVisible, _setModalVisible] = useState(true);
  const [_selectedFilter, _setSelectedFilter] = useState(0);

  const [_selectedLanguage, _setSelectedLanguage] = useState([1, 2]);

  //================================== filter Select functilon ==================================
  const OnClickSelectFilter = position => {
    _setSelectedFilter(position);
  };

  //================================== Price range Select functilon ==================================
  const OnSliderValueChange = (lowValue, highValue) => {
    _lowPrice = lowValue;
    _highPrice = highValue;
  };

  //================================== Language Select functilon ==================================
  const OnClickSelectedLanguage = optionId => {
    const isSelected = _selectedLanguage.includes(optionId);
    if (isSelected) {
      // If option is already selected, remove it
      _setSelectedLanguage(_selectedLanguage.filter(id => id !== optionId));
    } else {
      // If option is not selected, add it to the selected options
      _setSelectedLanguage([..._selectedLanguage, optionId]);
    }
  };

  //================================== OnClick Apply functilon ==================================
  const OnClickApply = () => {
    if (_selectedLanguage.length === 0) {
      Toast.show('Your must select at least one Language', Toast.LONG);
      return;
    }

    OnClickFilterValue(_lowPrice, _highPrice, _selectedLanguage);
    // OnClickLanguageFilter(_selectedLanguage);
    OnClickFilterClose();
  };

  //================================== title & Close ui functilon ==================================
  //title & Close ui function
  const TitleUI = () => {
    return (
      <>
        <View style={styles.titleViewStyle}>
          <Text style={styles.titleTextStyle}> Filter </Text>

          <TouchableOpacity
            style={styles.cancelTouchableStyle}
            onPress={() => OnClickFilterClose()}>
            <Image
              style={styles.icCancelStyle}
              source={icons.icCancel}
              resizeMode={'contain'}
            />
          </TouchableOpacity>
        </View>
      </>
    );
  };

  //================================== Devide ui functilon ==================================
  const DevideUI = () => {
    return (
      <View style={styles.devideViewStyle}>
        <LeftFilterDevisionUI />
        <View style={styles.lineViewStyle}></View>

        <RighFilterDevisionUI />
      </View>
    );
  };

  const LeftFilterDevisionUI = () => {
    return (
      <View style={styles.leftFilterTitleViewStyle}>
        <TouchableOpacity
          style={[
            styles.btnActiveTitleStyle,
            {
              backgroundColor:
                _selectedFilter == 0
                  ? colorName.whiteColor
                  : colorName.greyColorBB1,
            },
          ]}
          onPress={() => {
            OnClickSelectFilter(0);
          }}>
          <Text style={styles.btnActiveTextStyle}>Price</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.btnActiveTitleStyle,
            {
              backgroundColor:
                _selectedFilter == 1
                  ? colorName.whiteColor
                  : colorName.greyColorBB1,
            },
          ]}
          onPress={() => {
            OnClickSelectFilter(1);
          }}>
          <Text style={styles.btnActiveTextStyle}>Language</Text>
        </TouchableOpacity>
      </View>
    );
  };
  const RighFilterDevisionUI = () => {
    return (
      <View style={styles.rightFilterListViewStyle}>
        {_selectedFilter == 0 ? (
          <View style={{ width: '100%' }}>
            <PriceRangeSlider
              from={0}
              to={100}
              sliderValueChange={OnSliderValueChange}
            />
          </View>
        ) : _selectedFilter == 1 ? (
          <ScrollView
            style={{ marginTop: '3%' }}
            showsVerticalScrollIndicator={false}>
            {
              //Loop of JS which is like foreach loop
              languageList.map(LanguageUI)
            }
          </ScrollView>
        ) : null}
      </View>
    );
  };

  //================================== Language  ui functilon ==================================
  const LanguageUI = (language, key) => {
    return (
      <View style={styles.langMainViewStyle} key={language.langId}>
        <TouchableOpacity
          onPress={() => OnClickSelectedLanguage(language.langId)}
          style={styles.btnRadioViewStyle}>
          <View
            style={[
              styles.radioViewStyle,
              {
                borderColor: _selectedLanguage.includes(language.langId)
                  ? colorName.yellowColor
                  : colorName.bgPurpleColor,
              },
            ]}>
            {_selectedLanguage.includes(language.langId) && (
              <View style={styles.radioFillViewStyle} />
            )}
          </View>
          <Text style={styles.radioTitleTextStyle}>{language.langName}</Text>
        </TouchableOpacity>
      </View>
    );
  };

  //================================== Apply button ui functilon ==================================

  //Apple button ui function
  const ApplyUI = () => {
    return (
      <>
        <View style={styles.btnApplyViewStyle}>
          <TouchableOpacity
            style={styles.btnApplyTouchableStyle}
            onPress={() => OnClickApply()}>
            <Text style={styles.btnApplyTextStyle}> Apply </Text>
          </TouchableOpacity>
        </View>
      </>
    );
  };

  return (
    <View
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        bottom: Platform.OS == 'ios' ? 0 : 0,
      }}>
      <View style={styles.filterMainViewStyle}>
        <View style={styles.filterViewStyle}>
          <TitleUI />
          <View style={styles.rowlineViewStyle}></View>

          <DevideUI />
          <View style={styles.rowlineViewStyle}></View>

          <ApplyUI />
        </View>
      </View>
    </View>
  );
};

export default FilterView;
