import React from 'react';
import { Box, Typography, CircularProgress, Alert } from '@mui/material';
import {
  Assessment as TotalIcon,
  CheckCircle as ApprovedIcon,
  Cancel as RejectedIcon,
  AccessTime as TimeIcon,
} from '@mui/icons-material';
import {
  StatCard,
  ActivityChart,
  DecisionsChart,
  CategoriesChart,
  PeriodFilter,
} from '@/components/stats';
import { useStats } from '@/hooks';

// Форматирование времени
const formatTime = (seconds: number): string => {
  if (seconds < 60) {
    return `${seconds} сек`;
  }
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  if (minutes < 60) {
    return remainingSeconds > 0 ? `${minutes} мин ${remainingSeconds} сек` : `${minutes} мин`;
  }
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return `${hours} ч ${remainingMinutes} мин`;
};

const StatsPage: React.FC = () => {
  const {
    summary,
    activityData,
    decisionsData,
    categoriesData,
    loading,
    error,
    period,
    setPeriod,
  } = useStats();

  // Состояние загрузки
  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress size={60} />
      </Box>
    );
  }

  // Ошибка
  if (error) {
    return (
      <Box>
        <Typography variant="h4" component="h1" gutterBottom>
          Статистика модератора
        </Typography>
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }

  // Получаем значение "Всего проверено" в зависимости от периода
  const getTotalReviewed = (): number => {
    if (!summary) return 0;
    switch (period) {
      case 'today':
        return summary.totalReviewedToday;
      case 'week':
        return summary.totalReviewedThisWeek;
      case 'month':
        return summary.totalReviewedThisMonth;
      default:
        return summary.totalReviewed;
    }
  };

  const periodLabels = {
    today: 'за сегодня',
    week: 'за неделю',
    month: 'за месяц',
    custom: 'за период',
  };

  return (
    <Box>
      {/* Заголовок */}
      <Typography variant="h4" component="h1" gutterBottom>
        Статистика модератора
      </Typography>

      {/* Фильтр по периоду */}
      <PeriodFilter value={period} onChange={setPeriod} />

      {/* Карточки метрик */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            lg: 'repeat(4, 1fr)',
          },
          gap: 3,
          mb: 3,
        }}
      >
        <StatCard
          title={`Проверено ${periodLabels[period]}`}
          value={getTotalReviewed()}
          subtitle={`Всего: ${summary?.totalReviewed || 0}`}
          icon={<TotalIcon />}
          color="primary"
        />

        <StatCard
          title="Одобрено"
          value={`${summary?.approvedPercentage?.toFixed(1) || 0}%`}
          subtitle="от общего числа"
          icon={<ApprovedIcon />}
          color="success"
        />

        <StatCard
          title="Отклонено"
          value={`${summary?.rejectedPercentage?.toFixed(1) || 0}%`}
          subtitle="от общего числа"
          icon={<RejectedIcon />}
          color="error"
        />

        <StatCard
          title="Среднее время проверки"
          value={formatTime(summary?.averageReviewTime || 0)}
          subtitle="на одно объявление"
          icon={<TimeIcon />}
          color="info"
        />
      </Box>

      {/* Графики */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            lg: 'repeat(2, 1fr)',
          },
          gap: 3,
          mb: 3,
        }}
      >
        {/* График активности */}
        <ActivityChart data={activityData} />

        {/* Круговая диаграмма решений */}
        <DecisionsChart data={decisionsData} />
      </Box>

      {/* График по категориям */}
      <CategoriesChart data={categoriesData} />
    </Box>
  );
};

export default StatsPage;