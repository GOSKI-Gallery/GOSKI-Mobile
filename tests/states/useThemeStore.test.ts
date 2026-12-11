jest.mock('nativewind', () => ({
  colorScheme: { get: jest.fn().mockReturnValue('light'), set: jest.fn() },
}));

import { Appearance } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colorScheme } from 'nativewind';
import { THEME_STORAGE_KEY, getSystemTheme, useThemeStore } from '../../states/useThemeStore';

const mockSetColorScheme = colorScheme.set as jest.Mock;

describe('useThemeStore', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    AsyncStorage.clear();
    useThemeStore.setState({
      isDark: true,
      hydrated: false,
      preference: 'system',
    });
    jest.spyOn(Appearance, 'getColorScheme').mockReturnValue(null);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('starts with dark theme by default', () => {
    expect(useThemeStore.getState().isDark).toBe(true);
  });

  it('toggles theme', () => {
    const { toggleTheme } = useThemeStore.getState();
    toggleTheme();
    expect(useThemeStore.getState().isDark).toBe(false);
  });

  it('toggles back to dark', () => {
    useThemeStore.setState({ isDark: false });
    const { toggleTheme } = useThemeStore.getState();
    toggleTheme();
    expect(useThemeStore.getState().isDark).toBe(true);
  });

  it('aplica o tema no motor de estilos (NativeWind)', () => {
    useThemeStore.getState().toggleTheme();
    expect(mockSetColorScheme).toHaveBeenCalledWith('light');
  });

  it('persiste o tema escolhido com a chave `theme`', async () => {
    useThemeStore.getState().setTheme('light');
    await Promise.resolve();
    expect(await AsyncStorage.getItem(THEME_STORAGE_KEY)).toBe('light');
  });

  it('usa a preferência do sistema quando não há preferência armazenada', async () => {
    jest.spyOn(Appearance, 'getColorScheme').mockReturnValue('light');
    await useThemeStore.getState().hydrate();
    expect(useThemeStore.getState().isDark).toBe(false);
    expect(useThemeStore.getState().preference).toBe('system');
  });

  it('a preferência armazenada sobrescreve a preferência do sistema', async () => {
    jest.spyOn(Appearance, 'getColorScheme').mockReturnValue('light');
    await AsyncStorage.setItem(THEME_STORAGE_KEY, 'dark');
    await useThemeStore.getState().hydrate();
    expect(useThemeStore.getState().isDark).toBe(true);
    expect(useThemeStore.getState().preference).toBe('dark');
  });

  it('marca a hidratação depois de ler a preferência armazenada', async () => {
    expect(useThemeStore.getState().hydrated).toBe(false);
    await useThemeStore.getState().hydrate();
    expect(useThemeStore.getState().hydrated).toBe(true);
  });

  it('segue a mudança do sistema enquanto o usuário não escolher um tema', () => {
    useThemeStore.getState().syncSystemTheme('light');
    expect(useThemeStore.getState().isDark).toBe(false);
  });

  it('ignora a mudança do sistema depois de uma escolha explícita', () => {
    useThemeStore.getState().setTheme('dark');
    useThemeStore.getState().syncSystemTheme('light');
    expect(useThemeStore.getState().isDark).toBe(true);
    expect(useThemeStore.getState().preference).toBe('dark');
  });

  it('expõe a preferência do sistema quando ela existe', () => {
    jest.spyOn(Appearance, 'getColorScheme').mockReturnValue('dark');
    expect(getSystemTheme()).toBe('dark');
  });

  it('expõe null quando o sistema não informa preferência', () => {
    expect(getSystemTheme()).toBeNull();
  });
});
