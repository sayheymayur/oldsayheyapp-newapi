import React from 'react';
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
import { BaseUrl } from '../../../services/ApiUrl';

export default PostsList = props => {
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

    await axios
      .get(
        `${BaseUrl}sayhey/getAllPostList?pageIndex=${index}&pageSize=${20}`,
        // `${BaseUrl}sayhey/getPostForDashboard?pageIndex=${index}&pageSize=${50}`,
        {
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${userToken}`,
          },
        },
      )
      .then(res => {
        if (res.data.success === true) {
          const newData = res.data.data;
          console.log(
            'getPosts api response1 ',
            res.data.data.length,
            pageIndex,
          );
          setPostListData(draft => {
            draft.push(...newData);
          });
        }
      })
      .catch(error => {
        console.log('getPosts api error ', error);
      });
  };

  const onRefresh = async () => {
    setRefreshing(true);
    setPostListData([]); // Clear the current list
    setPageIndex(1); // Reset to the first page
    getPosts(1);
    setRefreshing(false);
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
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.container}>
      <FlatList
        data={postListData}
        renderItem={renderPost}
        keyExtractor={(item, index) => index.toString()} // Use a unique key for each item
        onEndReached={handleMore} // Load more data when the end is reached
        onEndReachedThreshold={0.8} // Trigger `handleMore` when 50% of the list is scrolled
        onMomentumScrollBegin={() => setOnEndReachedCalledDuringMomentum(false)} // Reset the flag
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        // ListFooterComponent={
        //   refreshing ? <ActivityIndicator size="small" color="#0000ff" /> : null
        // }
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1, // Ensure the container takes up the full available space
    width: '100%',
  },
});
