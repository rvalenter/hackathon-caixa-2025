import Index from '@/app/index';
import { render } from '@testing-library/react-native';
import React from 'react';
import { Platform } from 'react-native';

jest.mock('@/src/components/Cards/SimulationComponent', () => {
  return ({ resultado }) => <>{`Simulation: ${resultado && 'OK'}`}</>;
});

jest.mock('@/src/components/Forms/MobileComponent', () => {
  return ({ onResultado }) => <button testID="mobile-btn" onClick={() => onResultado({foo: 'bar'})}>Mobile</button>;
});

jest.mock('@/src/components/Forms/WebComponent', () => {
  return ({ onResultado }) => <button testID="web-btn" onClick={() => onResultado({foo: 'bar'})}>Web</button>;
});

jest.mock('@/src/layout/GlobalLayout', () => {
  return ({ children }) => <>{children}</>;
});

jest.mock('expo-image', () => ({
  ImageBackground: ({ children }) => <>{children}</>,
}));

describe('Index component', () => {
  it('renderiza WebComponent quando Platform.OS = web', () => {
    Platform.OS = 'web';
    const { getByTestId } = render(<Index />);
    expect(getByTestId('web-btn')).toBeTruthy();
  });

  it('renderiza MobileComponent quando Platform.OS != web', () => {
    Platform.OS = 'ios';
    const { getByTestId } = render(<Index />);
    expect(getByTestId('mobile-btn')).toBeTruthy();
  });
});
