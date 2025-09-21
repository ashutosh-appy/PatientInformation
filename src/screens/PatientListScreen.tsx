import React from 'react';
import {
  View,
  Text,
  Button,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { Patient } from '../types/Patient';
import { styles } from './styles';
import { useGetPatientsQuery } from '../api/patientApt';

type PatientListScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'PatientList'
>;

type Props = {
  navigation: PatientListScreenNavigationProp;
};

const PatientListScreen: React.FC<Props> = ({ navigation }) => {
  const { data, isLoading, error } = useGetPatientsQuery('1000596100');

  if (isLoading) return <ActivityIndicator size="large" />;
  if (error) {
    return <Text>Error loading patients</Text>;
  }

  console.log('Patient data:', data);
  const renderItem = ({ item }: { item: Patient }) => (
    <TouchableOpacity>
      <View style={styles.patientItem}>
        <Text style={styles.patientName}>{`${item.fname} ${item.lname}`}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList data={data} renderItem={renderItem} />
      <Button
        title="Go to Add Patient"
        onPress={() => navigation.navigate('AddPatient')}
      />
    </View>
  );
};

export default PatientListScreen;
