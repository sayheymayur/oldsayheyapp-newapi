import React, { useState, useEffect, memo } from "react";
import { View, Text, Image, TouchableOpacity, Dimensions } from "react-native";
import { useNavigation } from "@react-navigation/native";
import FastImage from "react-native-fast-image";

//style

import LrFlatlistStyle from "../../../style/LrFlatlistStyle";

import { colorName, fontSize, icons, screenName } from "../../../theme";
import { white } from "react-native-paper/lib/typescript/styles/themes/v2/colors";

const screenWidth = Dimensions.get("screen").width;

const ChatCallsList = props => {
  const {
    listenerData,
    onPress,
    OnClickStart,
    invitees,
    btnVisible,
    sessionId,
    highlight,
    OnClickProfileView,
    highlightMsg,
    OnClickClose,
    price,
  } = props;

  const navigation = useNavigation();

  const userRatingList = [];
  const emptyRatingList = [];

  const adduserRate = () => {
    for (let i = 1; i <= listenerData?.userRating; i++) {
      userRatingList.push(i);
    }
    for (let i = 1; i <= 5 - listenerData?.userRating; i++) {
      emptyRatingList.push(i);
    }
  };

  // ================ INActive Button UI ================
  const InActiveButtonUI = () => {
    return (
      <View style={{ width: "25%" }}>
        <TouchableOpacity
          style={[
            LrFlatlistStyle.payTouchableStyle,
            { width: "100%", backgroundColor: colorName.greyColor8B },
          ]}
          activeOpacity={0.7}>
          <Text
            style={LrFlatlistStyle.payTextStyle}
            numberOfLines={1}
            ellipsizeMode="tail">
            ₹ {price ? price : listenerData.userRate} / min
          </Text>
        </TouchableOpacity>

        <Text
          style={LrFlatlistStyle.offlibeTextStyle}
          numberOfLines={1}
          ellipsizeMode="tail">
          currently offline
        </Text>
      </View>
    );
  };

  // ================ Active Button UI ================

  const ActiveButtonUI = () => {
    return (
      <TouchableOpacity
        style={LrFlatlistStyle.payTouchableStyle}
        activeOpacity={0.7}
        onPress={() => {
          highlightMsg ? OnClickClose() : OnClickStart();
        }}
        onClick={() => {
          highlightMsg ? OnClickClose() : OnClickStart();
        }}>
        {highlight ? (
          <Text
            style={LrFlatlistStyle.payTextStyle}
            numberOfLines={1}
            ellipsizeMode="tail">
            {highlightMsg ? "Close" : "Resume"}
          </Text>
        ) : (
          <Text
            style={LrFlatlistStyle.payTextStyle}
            numberOfLines={1}
            ellipsizeMode="tail">
            ₹ {price ? price : listenerData.userRate} / min
          </Text>
        )}
      </TouchableOpacity>
    );
  };

  const openListenerPopup=()=>{
    if(sessionId==null){
     if (listenerData.availStatus == 1 || listenerData.availStatus == 3){
      OnClickStart()
     }
    }
  }

  return (
    // adduserRate(),
    <View style={{ width: "100%", padding: highlight ? 0 : 5 }}>
      <View
        style={
          highlight
            ? {}
            : {
                width: "100%",
                backgroundColor: "white",
                elevation: 1,
                paddingLeft: 15,
                paddingRight: 15,
                paddingTop: 8,
                paddingBottom: 8,
                borderRadius: 15,
              }
        }>
        <TouchableOpacity
          style={[
            LrFlatlistStyle.flMainViewStyle,
            highlight
              ? {
                  position: "absolute",
                  bottom: 2,
                  borderTopWidth: 1,
                  borderColor: "black",
                  backgroundColor: "white",
                  paddingBottom: "3%",
                }
              : {},
          ]}
          onPress={() => {
            highlightMsg ? OnClickClose() :  openListenerPopup() 
          }}>
          {/* <View style={LrFlatlistStyle.imgUserStyle} /> */}
          <FastImage
            style={LrFlatlistStyle.imgUserStyle}
            source={{
              uri: listenerData?.profilePhoto,
              priority: FastImage.priority.high,
              cache: FastImage.cacheControl.immutable,
            }}
            resizeMode={FastImage.resizeMode.cover}
          />

          <View style={[LrFlatlistStyle.userNameViewStyle]}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginTop: "1%",
              }}>
              <Text
                style={[LrFlatlistStyle.userNameTextStyle, { maxWidth: "85%" }]}
                numberOfLines={1}
                ellipsizeMode="tail">
                {listenerData?.fullName}
              </Text>
              <FastImage
                style={LrFlatlistStyle.icBlueTickStyle}
                source={icons.icVerifiedTick}
                resizeMode={FastImage.resizeMode.contain}
              />
            </View>

            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Text
                style={LrFlatlistStyle.languageTextStyle}
                numberOfLines={1}
                ellipsizeMode="tail">
                {listenerData?.languageKnown}
              </Text>
            </View>

            {highlight ? (
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Text
                  style={[
                    LrFlatlistStyle.languageTextStyle,
                    {
                      fontSize: 15,
                      color: highlightMsg ? "red" : "green",
                      fontWeight: "800",
                    },
                  ]}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  {highlightMsg ? highlightMsg : "On Going"}
                </Text>
              </View>
            ) : (
              false
            )}

            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginLeft: 1,
              }}>
              <View
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  marginLeft: 2,
                }}>
                <Text
                  style={LrFlatlistStyle.languageTextStyle}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  {listenerData.userRating}
                </Text>
                <Image
                  source={require("../../../../assets/images/star_icon.png")}
                  style={{ width: 10, height: 10, marginLeft: 2 }}
                />
              </View>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  paddingRight: "2%",
                }}>
                {/* <Text
                style={[
                  LrFlatlistStyle.userNameTextStyle,
                  { paddingRight: '3%' },
                ]}
                numberOfLines={1}
                ellipsizeMode="tail">
                {listenerData.userRating}
              </Text> */}

                {userRatingList.map((ratingValue, index) => {
                  return (
                    <FastImage
                      style={LrFlatlistStyle.icStarStyle}
                      source={icons.icStarFill}
                      resizeMode={FastImage.resizeMode.contain}
                      key={index}
                    />
                  );
                })}
                {emptyRatingList.map((ratingValue, index) => {
                  return (
                    <FastImage
                      style={LrFlatlistStyle.icStarStyle}
                      source={icons.icStarUnFill}
                      resizeMode={FastImage.resizeMode.contain}
                      key={index}
                    />
                  );
                })}
              </View>
              {/* 
          <Text
            style={[
              LrFlatlistStyle.languageTextStyle,
              {
                fontWeight: '700',
                textDecorationLine: 'line-through',
              },
            ]}
            numberOfLines={1}
            ellipsizeMode="tail">
            ₹10/min
          </Text>
          <Text
            style={[
              LrFlatlistStyle.languageTextStyle,
              {
                marginLeft: '4%',
                color: colorName.perColor,
                fontWeight: '700',
              },
            ]}
            numberOfLines={1}
            ellipsizeMode="tail">
            {listenerData.discount}%
          </Text> */}
            </View>
          </View>

          {/* {listenerData.availStatus == 1 || listenerData.availStatus == 3
          ? ActiveButtonUI()
          : InActiveButtonUI()} */}

          {btnVisible == 1 ? (
            highlight || sessionId == null ? (
              // ActiveButtonUI()
              listenerData?.availStatus == 1 ||
              listenerData?.availStatus == 3 ? (
                ActiveButtonUI()
              ) : (
                InActiveButtonUI()
              )
            ) : (
              InActiveButtonUI()
            )
          ) : (
            <TouchableOpacity
              style={LrFlatlistStyle.payTouchableStyle}
              activeOpacity={0.7}
              onPress={() => {
                {
                  highlightMsg ? OnClickClose : OnClickStart;
                }
              }}>
              {highlight ? (
                <Text
                  style={LrFlatlistStyle.payTextStyle}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  {highlightMsg ? "Close" : "Resume"}
                </Text>
              ) : (
                <Text
                  style={LrFlatlistStyle.payTextStyle}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  ₹ {listenerData?.userRate} / min
                </Text>
              )}
            </TouchableOpacity>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default memo(ChatCallsList);
