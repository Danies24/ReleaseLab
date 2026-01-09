import {Text,View,StyleSheet,NativeModules } from 'react-native';
import DeviceInfo from 'react-native-device-info';
const {BuildConfig} = NativeModules
function App() {
  return (
      <AppContent />
  );
}

function AppContent() {
  return (
    <View style={styles.container}>
      <Text style={styles.textColor}>Release Lab</Text>
      <Text style={styles.textColor}>Environment : {BuildConfig.ENVIRONMENT}</Text>
      <Text style={styles.textColor}>{DeviceInfo.getVersion()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5FCFF',
  },
  textColor:{
    color:'blue'
  }
  
});

export default App;
