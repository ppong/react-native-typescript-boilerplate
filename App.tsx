import "@/global.css";
import { GluestackUIProvider } from "@/components/ui/gluestack-ui-provider";
import { StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import SoundsScreen from './screens/SoundsScreen';
import FavoritesScreen from './screens/FavoritesScreen';
import MoreScreen from './screens/MoreScreen';
import { Ionicons, MaterialIcons, Feather } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();


// ...existing code...

export default function App() {
  return (
    <GluestackUIProvider mode="light"><NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: true,
            headerTitleAlign: 'left',
            headerTitleStyle: {
              fontSize: 28,
              fontWeight: 'bold',
              marginLeft: 8,
            },
            headerStyle: {
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              shadowOpacity: 0,
              elevation: 0,
            },
            tabBarIcon: ({ color, size }) => {
              if (route.name === 'Sounds') {
                return <GluestackUIProvider mode="light"><Ionicons name="musical-notes" size={size} color={color} /></GluestackUIProvider>;
              } else if (route.name === 'Favorites') {
                return <GluestackUIProvider mode="light"><MaterialIcons name="favorite" size={size} color={color} /></GluestackUIProvider>;
              } else if (route.name === 'More') {
                return <GluestackUIProvider mode="light"><Feather name="more-horizontal" size={size} color={color} /></GluestackUIProvider>;
              }
              return null;
            },
            tabBarActiveTintColor: '#007AFF',
            tabBarInactiveTintColor: 'gray',
          })}
        >
          <Tab.Screen name="Sounds" component={SoundsScreen} />
          <Tab.Screen name="Favorites" component={FavoritesScreen} />
          <Tab.Screen name="More" component={MoreScreen} />
        </Tab.Navigator>
      </NavigationContainer></GluestackUIProvider>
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
