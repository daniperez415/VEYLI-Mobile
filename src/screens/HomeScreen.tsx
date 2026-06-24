import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import { Envio } from '../types';
import { useEnvios } from '../hooks/useEnvios';

export default function HomeScreen() {
//obtiene la información desde el Custom Hook
  const {
    listaEnvios,
    cargando,
    getConductor,
  } = useEnvios();

  if (cargando) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Cargando envíos...</Text>
      </View>
    );
  }

  const renderItem = ({ item }: { item: Envio }) => {

    const conductor = getConductor(item.conductorId);

    return (
      <View style={styles.card}>

        <Text style={styles.title}>
          {item.codigoRastreo}
        </Text>

        <Text>
          Destino: {item.destino}
        </Text>

        <Text>
          Estado: {item.estado}
        </Text>

        <Text>
          Conductor: {conductor?.nombre}
        </Text>

      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={listaEnvios}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  card: {
    backgroundColor: '#F2F2F2',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },

  title: {
    fontWeight: 'bold',
    fontSize: 18,
  },

});