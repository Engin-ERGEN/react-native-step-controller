import { useState } from 'react';
import {
  Alert,
  Button,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Stepper, StepperItem } from 'react-native-step-controller';

export default function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  return (
    <View style={styles.screen}>
      <StatusBar />
      <Stepper
        showStepLabel
        containerStyle={styles.container}
        paginationContainerStyle={styles.pagination}
        LastStepFooterComponent={
          <Button
            title="Submit"
            onPress={() => Alert.alert('Done', `Welcome, ${name || 'there'}.`)}
          />
        }
      >
        <StepperItem title="Account" label="Account">
          <Text>Enter your name to continue.</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Full name"
            style={styles.input}
          />
        </StepperItem>
        <StepperItem title="Contact" label="Contact">
          <Text>How can we reach you?</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Email"
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
          />
        </StepperItem>
        <StepperItem title="Review" label="Review">
          <Text>Name: {name || '—'}</Text>
          <Text>Email: {email || '—'}</Text>
        </StepperItem>
      </Stepper>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  container: {
    backgroundColor: '#F2F2F2',
    padding: 16,
  },
  pagination: {
    borderRadius: 10,
    backgroundColor: 'white',
    elevation: 2,
  },
  input: {
    marginTop: 12,
    padding: 12,
    borderRadius: 8,
    backgroundColor: 'white',
  },
});
