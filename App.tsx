import React from 'react';
import { 
  View, 
  StyleSheet, 
  StatusBar, 
  Dimensions, 
  SafeAreaView 
} from 'react-native';
import SpinWheelWidget from 'react-native-spin-wheel';

// Get screen dimensions to force the Native View to a specific size
const { width, height } = Dimensions.get('window');

const App = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.wrapper}>
        <SpinWheelWidget 
          style={styles.wheel} 
          configUrl="https://yishay.me/tapp_widget_config.json" 
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5', // Light gray to distinguish from white screen
  },
  wrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wheel: {
    // Explicit dimensions help the Native side calculate its layout
    width: width,
    height: height,
    // Temporary background to debug if the view is actually there
    backgroundColor: 'transparent', 
  },
});

export default App;