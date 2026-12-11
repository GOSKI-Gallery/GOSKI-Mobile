import React from 'react';
import { render } from '@testing-library/react-native';
import GradientText from '../../../components/ui/GradientText';

describe('GradientText', () => {
  it('renders children text', () => {
    const { getByText } = render(<GradientText>GOSKI</GradientText>);
    expect(getByText('GOSKI')).toBeTruthy();
  });

  it('usa o token de accent (não mais um gradiente fora da marca)', () => {
    const { getByText } = render(<GradientText>expressões</GradientText>);
    expect(getByText('expressões').props.className).toContain('text-accent-text');
  });
});
