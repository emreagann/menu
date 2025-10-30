import { StyleSheet, Text, View,ScrollView,Pressable,Image} from 'react-native'
import React from 'react'
import {FOODS} from '../data/dummy-data'
import FoodIngredients from '../food/components/FoodIngredients'
import {CATEGORIES} from '../data/food-data'
import { useLayoutEffect,useContext } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useSelector,useDispatch } from 'react-redux';
import { addFavorite,removeFavorite } from '../store/redux/favorites'
export default function FoodDetailScreen({route,navigation}) {
  const favoriteFoodsIds= useSelector((state) => state.favorites.ids);
  const foodId = route.params.foodId
  const selectedFood = FOODS.find((food) => food.id === foodId)
  const foodIsFavorite = favoriteFoodsIds.includes(foodId);
  const dispatch = useDispatch();
  const pressHandler = () => {
    console.log('Pressed')
  }
  function changeFavorite(){
    if(foodIsFavorite){
      dispatch(removeFavorite({id:foodId}));
    }else{
      dispatch(addFavorite({id:foodId}) );
    }
  }
 useLayoutEffect(() => {
  navigation.setOptions({
    headerRight: () => {
      return (
        <Pressable onPress={pressHandler} style={({pressed})=> (pressed ? styles.pressed : null)}>
          <Ionicons name={foodIsFavorite ? 'star' : 'star-outline'} size={24} color="white" onPress={changeFavorite} />
        </Pressable>
      );
    },
  });
}, [navigation,changeFavorite]);

  return (
    <ScrollView style={styles.rootContainer}>
      <Image style={styles.image} source={{uri:selectedFood.imageUrl}}/>
       <View style={styles.details}>
                 <Text style={styles.detailItem}>{selectedFood.price}</Text>
<Text style={styles.detailItem}>{selectedFood.calories}</Text>

                </View>
                <View style={styles.listContainer}>
                  <View style={styles.subTitleContainer}>
                    <Text>Ingredients</Text>
                  </View>
                  <FoodIngredients data={selectedFood.ingredients}/>
                </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  rootContainer:{
   marginBottom:50,
  },
  image:{
    width:'100%',
    height:300
  },
  title:{
    textAlign:'center',
    fontSize:24,
    fontWeight:'bold',
    marginTop:5,
  },
   details:{
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'center',
    marginBottom:5,
  },
  detailItem:{
    marginHorizontal:4,
    fontSize:12,
    color:'red',
  },
  listContainer:{
    width:'100%',
    paddingHorizontal:10,
  },
  subTitleContainer:{
    alignItems:'center',
    borderBottomWidth:2,
    borderBottomColor:'orange',
    marginVertical:5,
  },
  subTitle:{
    color:'orange',
    fontSize:24,
    fontWeight:'bold',
  },
  pressed:{
    opacity:0.5,
  }
})