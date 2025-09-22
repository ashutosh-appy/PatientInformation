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

  const renderItem = ({ item }: { item: Patient }) => (
    <TouchableOpacity>
      <View className="bg-white p-4 my-2 rounded-lg shadow-sm ">
        <Text className="text-lg font-bold text-gray-800">{`${item.fname} ${item.lname}`}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 px-4">
      <FlatList data={data} renderItem={renderItem} />
      <Button
        title="Go to Add Patient"
        onPress={() => navigation.navigate('AddPatient')}
      />
    </View>
  );
};

export default PatientListScreen;
