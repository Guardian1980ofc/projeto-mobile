import { useEffect, useState } from 'react';
import { useColorScheme as useRNColorScheme } from 'react-native';

/**
 * Mantém o tema claro durante a renderização estática e lê a preferência do navegador
 * após a hidratação no cliente web.
 */
export function useColorScheme() {
  // Evita que HTML inicial dependa de uma preferência que o servidor não conhece.
  const [hasHydrated, setHasHydrated] = useState(false);

  useEffect(() => {
    setHasHydrated(true);
  }, []);

  // O hook nativo acompanha mudanças posteriores no esquema do dispositivo.
  const colorScheme = useRNColorScheme();

  if (hasHydrated) {
    return colorScheme;
  }

  return 'light';
}
