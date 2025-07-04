import React, { useRef } from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  FlatList,
  ScrollView,
} from 'react-native';
import { useImmer } from 'use-immer';
import Post from '../Post/Post';
import { useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { BaseUrl } from '../../Api/Url';

export default PostsList = props => {
  const flatListRef = useRef();
  const [pageIndex, setPageIndex] = useImmer(1);
  const [postListData, setPostListData] = useImmer([]);
  const [refreshing, setRefreshing] = useImmer(false);
  const [
    onEndReachedCalledDuringMomentum,
    setOnEndReachedCalledDuringMomentum,
  ] = useImmer(false);

  useEffect(() => {
    getPosts(1);
  }, []);

  useEffect(() => {
    if (pageIndex > 1) {
      getPosts(pageIndex);
    }
  }, [pageIndex]);

  const getPosts = async index => {
    let userToken = await AsyncStorage.getItem('accessToken');
    const BaseUrl = 'https://paapi.sayhey.co.in/api/'

    await axios
      .get(
        `${BaseUrl}community/posts/latest?page=${index}&limit=${20}`,
        // `${BaseUrl}sayhey/getPostForDashboard?pageIndex=${index}&pageSize=${50}`,
        {
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${userToken}`,
          },
        },
      )
      .then(res => {
        if (res.data.success !== false) {
          const newData = res.data;
          console.log(
            'getPosts api response1 ',
            res.data.length,
            pageIndex,
          );
          setPostListData(draft => {
            draft.push(...newData);
          });

          if (index == 1) {
            setPostListData(draft => {
              draft = newData;
              console.log('postdata after refresh', draft.length);
              return draft;
            });
          } else {
            setPostListData(draft => {
              draft.push(...newData);
              console.log('postdata after handlemore', draft.length);
              return draft;
            });
          }
        }
      })
      .catch(error => {
        console.log('getPosts api error ', error);
      });

    setRefreshing(false);
  };

  const onRefresh = async () => {
    flatListRef.current.scrollToOffset({ animated: true, offset: 0 });
    console.log('onRefresh called');
    setRefreshing(true);
    setPostListData([]); // Clear the current list
    setPageIndex(draft => {
      draft = 1; // Reset the page index to 1
      return draft;
    }); // Reset to the first page
    getPosts(1);
  };

  const handleMore = async () => {
    if (!onEndReachedCalledDuringMomentum) {
      setOnEndReachedCalledDuringMomentum(true); // Set the flag to true
      setPageIndex(draft => draft + 1);
    }
  };

  const renderPost = ({ item }) => {
    // console.log('renderPost item ', item);
    return <Post refresh={() => onRefresh()} data={item} />;
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={postListData}
        renderItem={renderPost}
        keyExtractor={(item, index) => index.toString()} // Use a unique key for each item
        onEndReached={handleMore} // Load more data when the end is reached
        onEndReachedThreshold={1} // Trigger `handleMore` when 50% of the list is scrolled
        onMomentumScrollBegin={() => setOnEndReachedCalledDuringMomentum(false)} // Reset the flag
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        // ListFooterComponent={
        //   refreshing ? <ActivityIndicator size="small" color="#0000ff" /> : null
        // }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1, // Ensure the container takes up the full available space
    width: '100%',
  },
});
