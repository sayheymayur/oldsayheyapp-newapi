import React, { useState, useEffect } from 'react';
import { View, Text, Image } from 'react-native';

import SwipeUpDownModal from 'react-native-swipe-modal-up-down';

import styles from '../../PostShare/style';

import { commonText, icons, images } from '../../../theme';

const HelpCategoryList = props => {
  const { _tagCategoryListDailog, _categoryDataList, onPress } = props;

  return (
    <SwipeUpDownModal
      modalVisible={_tagCategoryListDailog}
      onRequestClose={() => {
        _setTagCategoryListDailog(false);
      }}
      ContentModal={
        <TouchableOpacity
          activeOpacity={1}
          style={styles.containerContent}
          onPress={() => {
            _setTagCategoryListDailog(false);
          }}>
          <View style={styles.flexView} />
          <View style={styles.flexView} />
          <TouchableOpacity activeOpacity={1} style={styles.containerHeader}>
            <View style={styles.downLineView} />
            <View style={styles.rowViewContainer}>
              <Text style={styles.subTagDownTitleText}>Select Category</Text>
            </View>

            {_categoryDataList.map((item, index) => {
              const isSelected = _selectedItem === item.id;

              return (
                <TouchableOpacity
                  style={styles.tagDownRowView}
                  onPress={() => {
                    _setSelectedItem(item.id);
                    _setSelectedCategory(item.categoryName);
                    _setTagCategoryListDailog(false);
                  }}
                  key={index}>
                  <View style={styles.downRadioImage}>
                    {isSelected === true && (
                      <View style={styles.downSelectRadioImage} />
                    )}
                  </View>
                  <Text
                    style={styles.tagCategoryTitleText}
                    allowFontScaling={false}>
                    {item.categoryName}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </TouchableOpacity>
        </TouchableOpacity>
      }
      ContentModalStyle={styles.Modal}
      onClose={() => {
        _setTagCategoryListDailog(false);
      }}
    />
  );
};

export default HelpCategoryList;
