import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Ionicons from '@expo/vector-icons/Ionicons';

import CategoriesScreen from './screens/CategoriesScreen';
import FoodOverviewScreen from './screens/FoodOverviewScreen';
import FoodDetailScreen from '../screens/FoodDetailScreen';
import { createDrawerNavigator } from '@react-navigation/drawer';
import FavoriteScreen from './screens/FavoriteScreen';
import FavoriteContextProvider from './store/FavoriteContext';
import {Provider} from 'react-redux';
import {store} from './store/redux/store';
const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();
function DrawerNavigator(){
  return(
    <Drawer.Navigator screenOptions={{headerStyle:{backgroundColor:'blue'},headerTitle:'white'
    ,contentStyle:'lightblue'}}>
      <Drawer.Screen name="Categories" component={CategoriesScreen} options={{
        title:'All Categories',
        drawerIcon:({})=> <Ionicons name="list" size={24} color="white" />
      }}/>
      <Drawer.Screen name="Favorites" component={FavoriteScreen} options={{
        title:'My Favorites',
        drawerIcon:({})=> <Ionicons name="list" size={24} color="white" />
      }}/>
       
    </Drawer.Navigator>
  )
}
export default function App() {
  return (
    <NavigationContainer>
      <Provider store={store}>
      <Stack.Navigator screenOptions={{headerStyle:{backgroundColor:'blue'},headerTitle:'white'
    ,contentStyle:'lightblue'}}>
        <Stack.Screen name="Categories" component={CategoriesScreen} options={{
          title:'All Categories',
        }} />
        <Stack.Screen name="FoodOverview" component={FoodOverviewScreen} />
          <Stack.Screen name="FoodDetail" component={FoodDetailScreen} options={{title:'Description',

          }} />
                  <Stack.Screen name="Drawer" component={DrawerNavigator} options={{
                    headerShown:'false'

                  }} />

      </Stack.Navigator>
      </Provider>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
