import { Stepper, StepperItem } from 'react-native-step-controller';
import {
  Alert,
  Button,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function App() {
  return (
    <View style={{ flex: 1 }}>
      <StatusBar />
      <Stepper
        animated
        LastStepFooterComponent={() => {
          return (
            <TouchableOpacity>
              <Button
                onPress={() =>
                  Alert.alert('Uyarı', 'Başarılı bir şekilde gönderildi.')
                }
                title="Gönder"
              ></Button>
            </TouchableOpacity>
          );
        }}
        canClickStepNumber
        containerStyle={{ backgroundColor: '#F2F2F2', padding: '2%' }}
        paginationContainerStyle={{
          borderRadius: 10,
          backgroundColor: 'white',
          elevation: 2,
        }}
      >
        <StepperItem>
          <Text>engin</Text>
        </StepperItem>
        <StepperItem>
          <Text>engin</Text>
        </StepperItem>
        <StepperItem>
          <Text>engin</Text>
        </StepperItem>
      </Stepper>
    </View>
  );
}
