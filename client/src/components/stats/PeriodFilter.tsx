import React from 'react';
import { ToggleButton, ToggleButtonGroup, Paper, Typography, Box } from '@mui/material';
import {
  Today as TodayIcon,
  DateRange as WeekIcon,
  CalendarMonth as MonthIcon,
} from '@mui/icons-material';
import type { StatsPeriod } from '@/types';

interface PeriodFilterProps {
  value: StatsPeriod;
  onChange: (period: StatsPeriod) => void;
}

const PeriodFilter: React.FC<PeriodFilterProps> = ({ value, onChange }) => {
  const handleChange = (_event: React.MouseEvent<HTMLElement>, newValue: StatsPeriod | null) => {
    if (newValue) {
      onChange(newValue);
    }
  };

  return (
    <Paper sx={{ p: 2, mb: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
        <Typography variant="body1" fontWeight="medium">
          Период:
        </Typography>

        <ToggleButtonGroup
          value={value}
          exclusive
          onChange={handleChange}
          aria-label="период статистики"
          size="small"
        >
          <ToggleButton value="today" aria-label="сегодня">
            <TodayIcon sx={{ mr: 1 }} />
            Сегодня
          </ToggleButton>
          <ToggleButton value="week" aria-label="неделя">
            <WeekIcon sx={{ mr: 1 }} />
            Последние 7 дней
          </ToggleButton>
          <ToggleButton value="month" aria-label="месяц">
            <MonthIcon sx={{ mr: 1 }} />
            Последние 30 дней
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>
    </Paper>
  );
};

export default PeriodFilter;