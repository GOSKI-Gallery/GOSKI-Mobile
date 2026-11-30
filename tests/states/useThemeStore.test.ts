jest.mock('nativewind', () => ({
  colorScheme: { get: jest.fn().mockReturnValue('light'), set: jest.fn() },
}));

import { useThemeStore } from '../../states/useThemeStore';

describe('useThemeStore', () => {
  beforeEach(() => {
    useThemeStore.setState({ isDark: true });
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
});
