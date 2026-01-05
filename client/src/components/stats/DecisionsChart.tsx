import React from 'react';
import { Paper, Typography, Box, useTheme } from '@mui/material';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { DecisionsData } from '@/types';

interface DecisionsChartProps {
  data: DecisionsData | null;
}

const COLORS = {
  approved: '#4CAF50',
  rejected: '#F44336',
  requestChanges: '#FF9800',
};

const LABELS = {
  approved: 'Одобрено',
  rejected: 'Отклонено',
  requestChanges: 'На доработку',
};

const DecisionsChart: React.FC<DecisionsChartProps> = ({ data }) => {
  const theme = useTheme();

  if (!data) {
    return (
      <Paper sx={{ p: 3, height: 400 }}>
        <Typography variant="h6" gutterBottom>
          Распределение решений
        </Typography>
        <Box
          sx={{
            height: 300,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Typography color="text.secondary">Нет данных</Typography>
        </Box>
      </Paper>
    );
  }

  const chartData = [
    { name: LABELS.approved, value: data.approved, color: COLORS.approved },
    { name: LABELS.rejected, value: data.rejected, color: COLORS.rejected },
    { name: LABELS.requestChanges, value: data.requestChanges, color: COLORS.requestChanges },
  ].filter((item) => item.value > 0);

  const total = chartData.reduce((sum, item) => sum + item.value, 0);

  return (
    <Paper sx={{ p: 3, height: 400 }}>
      <Typography variant="h6" gutterBottom>
        Распределение решений
      </Typography>

      {total === 0 ? (
        <Box
          sx={{
            height: 300,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Typography color="text.secondary">Нет данных за выбранный период</Typography>
        </Box>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name}: ${((percent ?? 0) * 100).toFixed(0)}%`}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: theme.palette.background.paper,
                border: `1px solid ${theme.palette.divider}`,
                borderRadius: 8,
              }}
              formatter={(value) => [`${value ?? 0} шт.`, '']}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      )}
    </Paper>
  );
};

export default DecisionsChart;