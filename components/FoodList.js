import { StyleSheet, Text, View,FlatList } from 'react-native'
import FoodItem from '../components/FoodItem'
export default function FoodList({items}) {
function renderFoodItem(itemData){
                   const foodItemProps = {
                      id: itemData.item.id,
                      title: itemData.item.title,
                      imageUrl: itemData.item.imageUrl,
                       price: itemData.item.price,
                      calories: itemData.item.calories,
                      ingredients: itemData.item.ingredients
                   }
                     return <FoodItem {...foodItemProps}/>
          }
          return (
                       <View>
      <FlatList data={items} keyExtractor={(item)=>item.id} renderItem={renderFoodItem}/>
    </View>
          )
}
