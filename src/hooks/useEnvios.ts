import { useEffect, useState } from 'react';
import { envios, conductores } from '../services/envioService';
import { Envio, Conductor } from '../types';

export const useEnvios = () => {

  //almacena la lista de envios que se mostrara
  const [listaEnvios, setListaEnvios] = useState<Envio[]>([]);

  //controla si los datos siguen cargando o ya estan disponibles
  const [cargando, setCargando] = useState(true);

  //solo se ejecuta una sola vez al iniciar el componente para cargar los datos
  useEffect(() => {

    setTimeout(() => {
      setListaEnvios(envios);
      setCargando(false);
    }, 1500);

  }, []);

  //aqui busca y devuelve el conductor asociado al envío
  const getConductor = (
    conductorId: number
  ): Conductor | undefined => {

    return conductores.find(
      conductor => conductor.id === conductorId
    );
  };

  //devuelve los datos y funciones que utilizarán las pantallas
  return {
    listaEnvios,
    cargando,
    getConductor,
  };
};