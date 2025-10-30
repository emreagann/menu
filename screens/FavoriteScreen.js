import { StyleSheet, Text, View } from 'react-native'
import React,{useContext} from 'react'
import FavoriteContext from '../store/FavoriteContext'
import {FOODS}from '../data/dummy-data'
import FoodList from '../components/FoodList'
import { useSelector } from 'react-redux';
export default function FavoriteScreen() {
   const favoriteFoodsIds= useSelector((state) => state.favorites.ids);
  const favoriteFoods = FOODS.filter((food) => favoriteFoodsIds.includes(food.id));
  if(favoriteFoods.length === 0){
    return (
      <View style={styles.rootContainer}> 
        <Text style={styles.text}>You have no favorite foods yet.</Text>
      </View>
    )
  }
  return <FoodList items={favoriteFoods}/>
}

const styles = StyleSheet.create({
  rootContainer:{
    flex:1,
    justifyContent:'center',
    alignItems:'center'
  },
  text:{
    fontSize:18,
    fontWeight:'bold',
  }
})