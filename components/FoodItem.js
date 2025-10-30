import { StyleSheet, Text, View,Pressable,Image} from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
export default function FoodItem({id,title,imageUrl,price,calories,ingredients}) {
  const navigation = useNavigation();
  function foodItemHandler(){
    navigation.navigate('FoodDetail',{
      foodId:id
    });
  }
  return (
    <View style={styles.foodItem}>
     <Pressable
             style={({ pressed }) => [
               styles.button,
               pressed ? styles.buttonPressed : null,
             ]}
             onPress={foodItemHandler}>
        <View style={styles.innerView}>
          <View>
            <Image source={{uri:imageUrl}} style={styles.image}/>
              <Text>{title}</Text>
          </View>
          <View style={styles.details}>
            <Text style={styles.detailItem}>{price}</Text>
            <Text  style={styles.detailItem}>{calories}</Text>
          </View>
        </View>

      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  foodItem:{
    margin:15,
    backgroundColor:'white',
    elevation: 4,
    shadowColor: '#171717',
    shadowOffset: { width: -2, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    borderRadius:10,
    overflow:'hidden'
  },
  image:{
    width:'100%',
    height:200
  },
  title:{
    textAlign:'center',
    fontWeight:'bold',
    fontSize:18,
    margin:8
  },
  details:{
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'center',
    marginBottom:5,
  },
  detailItem:{
    marginHorizontal:4,
  },
  buttonPressed:{
    opacity:0.5
  }
})