import React, { useState } from 'react';
import { View, TextInput, Button } from 'react-native';
import { styles } from './styles';

const AddPatientScreen: React.FC = () => {
  const [fname, setFname] = useState('');
  const [lname, setLname] = useState('');
  const [age, setAge] = useState('');
  const [mobileno, setMobileno] = useState('');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Male');

  const handleAddPatient = () => {
    console.log('Adding patient with details');
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="First Name"
        value={fname}
        onChangeText={setFname}
      />
      <TextInput
        placeholder="Last Name"
        value={lname}
        onChangeText={setLname}
      />
      <TextInput
        placeholder="Age"
        value={age}
        onChangeText={setAge}
        keyboardType="numeric"
      />
      <TextInput
        placeholder="Gender"
        value={gender}
        onChangeText={text => setGender(text as 'Male' | 'Female' | 'Other')}
      />
      <TextInput
        placeholder="Mobile No"
        value={mobileno}
        onChangeText={setMobileno}
        keyboardType="phone-pad"
      />
      <Button title="Add Patient" onPress={handleAddPatient} />
    </View>
  );
};

export default AddPatientScreen;
