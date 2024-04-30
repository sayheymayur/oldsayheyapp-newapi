import { StyleSheet, Dimensions } from 'react-native';

// screen sizing
const { width, height } = Dimensions.get('window');
// orientation must fixed
const SCREEN_WIDTH = width < height ? width : height;

const recipeNumColums = 2;
// item size
const RECIPE_ITEM_HEIGHT = 150;
const RECIPE_ITEM_MARGIN = 20;

// 2 photos per width
export const RecipeCard = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: RECIPE_ITEM_MARGIN,
    marginTop: 20,
    marginBottom: 10,
    width: (SCREEN_WIDTH - (recipeNumColums + 1) * RECIPE_ITEM_MARGIN) / recipeNumColums,
    height: RECIPE_ITEM_HEIGHT + 70,
    borderColor: '#cccccc',
    borderWidth: 0.5,
    borderRadius: 15
  },
  photo: {
    width: (SCREEN_WIDTH - (recipeNumColums + 1) * RECIPE_ITEM_MARGIN) / recipeNumColums,
    height: RECIPE_ITEM_HEIGHT,
    borderRadius: 15,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0
  },
  title: {
    flex: 1,
    fontSize: 14,
    textAlign: 'left',
    color: '#444444',
    marginTop: 3,
    marginRight: 5,
    marginLeft: 5,
    alignSelf: 'flex-start',
    fontFamily: 'Nunito-Regular',
  },
  price: {
    flex: 1,
    fontSize: 14,
    textAlign: 'left',
    color: '#195C2E',
    marginRight: 5,
    marginLeft: 5,
    alignSelf: 'flex-start',
    fontFamily: 'Nunito-Regular'
  },
  category: {
    marginTop: 5,
    marginBottom: 5
  },
  image: {
    width: SCREEN_WIDTH,
    resizeMode: 'contain',
    height: 150,
    marginTop: 5,
  },
  reboinContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    marginTop: 10,
    width: 50,
    height: 30
  },
  noRecordTitle: {
    flex: 1,
    fontSize: 20,
    textAlign: 'center',
    fontWeight: 'bold',
    justifyContent: 'center',
    color: '#000',
    fontFamily: 'Nunito-Regular'
  },
});
