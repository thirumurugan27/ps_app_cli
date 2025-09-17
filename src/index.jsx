import { StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { navigationRef } from './navigation/navigationService';
import routes from './navigation/routes';
import { backgroundColor, primaryColor } from './theme/color';
const Stack = createStackNavigator();


function App() {
  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator
        screenOptions={{ cardStyle: { backgroundColor: backgroundColor } }}
        initialRouteName="Home"
      >
        {routes.map(route => (
          <Stack.Screen
            key={route.name}
            name={route.name}
            component={route.compound}
            options={{
              title: route.title,
              headerShown: route.header,
              headerBackTitle: '',
              headerStyle: {
                backgroundColor: route.primaryHeader
                  ? primaryColor
                  : backgroundColor,
                borderColor: route.primaryHeader
                  ? primaryColor
                  : backgroundColor,
                shadowColor: route.primaryHeader
                  ? primaryColor
                  : backgroundColor,
              },
              headerTintColor: route.primaryHeader ? 'white' : '#3e3f40',
              headerTitleStyle: {
                fontWeight: 'semibold',
                fontSize: 18,
                letterSpacing: 1,
                textAlign: 'left',
              },
            }}
          />
        ))}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
