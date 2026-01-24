import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ThemeProvider, createTheme } from '@mui/material';
import StatCard from './StatCard';

const theme = createTheme();

const renderWithTheme = (component: React.ReactElement) => {
  return render(
    <ThemeProvider theme={theme}>
      {component}
    </ThemeProvider>
  );
};

describe('StatCard', () => {
  it('отображает заголовок и значение', () => {
    renderWithTheme(
      <StatCard title="Всего проверено" value={100} />
    );

    expect(screen.getByText('Всего проверено')).toBeInTheDocument();
    expect(screen.getByText('100')).toBeInTheDocument();
  });

  it('отображает подзаголовок', () => {
    renderWithTheme(
      <StatCard 
        title="Всего проверено" 
        value={100} 
        subtitle="за сегодня" 
      />
    );

    expect(screen.getByText('за сегодня')).toBeInTheDocument();
  });

  it('отображает строковое значение', () => {
    renderWithTheme(
      <StatCard title="Одобрено" value="75.5%" />
    );

    expect(screen.getByText('75.5%')).toBeInTheDocument();
  });

  it('отображает иконку', () => {
    const TestIcon = () => <span data-testid="test-icon">Icon</span>;
    
    renderWithTheme(
      <StatCard title="Test" value={0} icon={<TestIcon />} />
    );

    expect(screen.getByTestId('test-icon')).toBeInTheDocument();
  });
});