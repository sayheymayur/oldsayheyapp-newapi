import React, { useState, createRef, useEffect } from 'react';
import {
  TextInput,
  View,
  Text,
  Image,
  TouchableOpacity,
  Dimensions,
  FlatList,
} from 'react-native';

import SwipeUpDownModal from 'react-native-swipe-modal-up-down';

import HelpCategoryList from '../HelpCategoryList';

import styles from '../../PostShare/style';
import FeedBackStyle from '../../../style/FeedBackStyle';
import { commonText, icons } from '../../../theme';
const screenWidth = Dimensions.get('screen').width;

const categoryDataList = [
  {
    id: 1,
    categoryName: 'Calls',
    isSelected: false,
  },
  {
    id: 2,
    categoryName: 'Chats',
    isSelected: false,
  },
  {
    id: 3,
    categoryName: 'Payments',
    isSelected: false,
  },
  {
    id: 4,
    categoryName: 'Community',
    isSelected: false,
  },
  {
    id: 5,
    categoryName: 'Issue - 4',
    isSelected: false,
  },
  {
    id: 6,
    categoryName: 'Issue - 5',
    isSelected: false,
  },
];

const AddHelpAndSupportScreen = props => {
  const [_categoryListVisibility, _setCategoryListVisibility] = useState(false);
  const [_categoryDataList, _setCategoryDataList] = useState(categoryDataList);
  const [_selectedCategoryId, _setSelectedCategoryId] = useState(null);
  const [_selectedCategory, _setSelectedCategory] = useState(null);

  useEffect(() => {}, []);

  const CategoryListUI = () => {
    return (
      <SwipeUpDownModal
        modalVisible={_categoryListVisibility}
        onRequestClose={() => {
          _setCategoryListVisibility(false);
        }}
        ContentModal={
          <TouchableOpacity
            activeOpacity={1}
            style={styles.containerContent}
            onPress={() => {
              _setCategoryListVisibility(false);
            }}>
            <View style={styles.flexView} />
            <View style={styles.flexView} />
            <TouchableOpacity activeOpacity={1} style={styles.containerHeader}>
              <View style={styles.downLineView} />
              <View style={styles.rowViewContainer}>
                <Text style={styles.subTagDownTitleText}>Select Category</Text>
              </View>

              {_categoryDataList.map((item, index) => {
                const isSelected = _selectedCategoryId === item.id;

                return (
                  <TouchableOpacity
                    style={styles.tagDownRowView}
                    onPress={() => {
                      _setSelectedCategoryId(item.id);
                      _setSelectedCategory(item.categoryName);
                      _setCategoryListVisibility(false);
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
          _setCategoryListVisibility(false);
        }}
      />
    );
  };

  return (
    <View style={FeedBackStyle.mainViewStyle}>
      {/* Header UI View */}
      <View style={FeedBackStyle.headerViewMainStyle}>
        <View style={FeedBackStyle.headerViewStyle}>
          <TouchableOpacity
            style={FeedBackStyle.btnBackTouchableStyle}
            onPress={() => {
              props.navigation.goBack();
            }}>
            <Image
              style={FeedBackStyle.backImgStyle}
              source={icons.icArrowLeft}
              resizeMode={'contain'}
            />
          </TouchableOpacity>

          <Text
            style={FeedBackStyle.titleTextStyle}
            numberOfLines={1}
            ellipsizeMode="tail"
            allowFontScaling={false}>
            {commonText.helpSupport}
          </Text>
        </View>
      </View>

      {/* UI View */}
      <View style={FeedBackStyle.uiViewStyle}>
        <View style={FeedBackStyle.titleViewStyle}>
          <View style={FeedBackStyle.textInputViewStyle}>
            <TextInput
              placeholder="title"
              placeholderTextColor="#8A8A8A"
              style={FeedBackStyle.titleTextInputStyle}
              allowFontScaling={false}
            />
          </View>

          <TouchableOpacity
            style={FeedBackStyle.categoryViewStyle}
            onPress={() => {
              _setCategoryListVisibility(true);
            }}>
            <Text style={FeedBackStyle.categoryTextStyle}>
              {_selectedCategory == null
                ? commonText.selectCategory
                : _selectedCategory}
            </Text>

            <Image
              style={FeedBackStyle.backImgStyle}
              resizeMode={'contain'}
              source={icons.icArrowdown}
            />
          </TouchableOpacity>

          <View
            style={[
              FeedBackStyle.textInputViewStyle,
              { height: screenWidth / 3.5, paddingTop: 12 },
            ]}>
            <TextInput
              placeholder="eg: I have an issue...."
              // value={username}
              multiline={true}
              numberOfLines={5}
              blurOnSubmit={true}
              textAlignVertical="top"
              placeholderTextColor="#8A8A8A"
              //     onChangeText={text => this.setState({ username: text })}
              style={FeedBackStyle.titleTextInputStyle}
              allowFontScaling={false}
            />
          </View>
        </View>

        <View style={FeedBackStyle.btnUploadViewStyle}>
          <TouchableOpacity style={FeedBackStyle.btnSnapShotStyle}>
            <Image
              source={icons.icUpload}
              style={FeedBackStyle.icUploadStyle}
              resizeMode="contain"></Image>

            <Text style={FeedBackStyle.btnSnapShotTextStyle}>
              snapshot (optional)
            </Text>
          </TouchableOpacity>
        </View>

        {CategoryListUI()}

        <View style={FeedBackStyle.btnViewStyle}>
          <TouchableOpacity style={FeedBackStyle.btnSubmitStyle}>
            <Text style={FeedBackStyle.btnSubmitTextStyle}>
              {commonText.submitRequest}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
export default AddHelpAndSupportScreen;
